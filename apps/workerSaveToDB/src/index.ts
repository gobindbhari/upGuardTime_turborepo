import { Prisma, prismaClient } from "@repo/db";
import {
  createXReadGroup,
  ensureGroup,
  getQueueStats,
  xACK,
  xACKBulk,
  xAddToAlert,
} from "@repo/redis";
import { RedisStreamResponse } from "@repo/types/types";
import dotenv from "dotenv";
dotenv.config();

const GROUP_NAME = process.env.GROUP_NAME || "logger";
const WORKER_ID = process.env.WORKER_ID || "1";
const STREAM_NAME = process.env.STREAM_NAME || "saveToDb";

const DATABASE_URL = process.env.DATABASE_URL;
const REDIS_URL = process.env.REDIS_URL;

if (!GROUP_NAME) {
  throw new Error("CONSUMER GROUP not provided");
}

if (!WORKER_ID) {
  throw new Error("WORKER not provided");
}

if (!DATABASE_URL) {
  throw new Error("DATABASE URL not provided");
}

if (!REDIS_URL) {
  throw new Error("Redis URL not provided");
}

enum Website_status {
  up = "up",
  down = "down",
  unknown = "unknown",
}

async function main() {
  // console.log("STREAM_NAME ==>", STREAM_NAME);
  // console.log("GROUP_NAME ==>", GROUP_NAME);

  await ensureGroup(STREAM_NAME, GROUP_NAME);

  const stats = await getQueueStats(STREAM_NAME, GROUP_NAME);
  console.log("Queue Stats:", stats);

  while (1) {
    const response: RedisStreamResponse[] = await createXReadGroup(
      GROUP_NAME,
      WORKER_ID,
      STREAM_NAME
    );

    // console.log("response ==>", response);
    if (!response || response.length === 0 || !response[0]?.messages) {
      continue;
    }

    console.log("response ==>", response);
    console.log("response[0]?.messages[0] ==>", response[0]?.messages[0]);

    const messages = response[0].messages;

    const websiteIds = [
      ...new Set(messages.map((msg) => msg.message.website_id as string)),
    ];

    const validWebsiteRecords = await prismaClient.website.findMany({
      where: { id: { in: websiteIds as string[] } },
      select: {
        id: true,
        url: true,
        user_id: true,
        User: {
          select: { email: true },
        },
      },
    });
    const validWebsiteRecordstest = await prismaClient.website.findMany();

    console.log("validWebsiteRecords ==>", validWebsiteRecords);
    console.log("validWebsiteRecordstest ==>", validWebsiteRecordstest);

    const websiteInfoMap = new Map(
      validWebsiteRecords.map((w) => [
        w.id,
        {
          url: w.url,
          user_id: w.user_id,
          email: w.User.email,
        },
      ])
    );

    const validWebsiteSet = new Set(validWebsiteRecords.map((w) => w.id));

    const records: {
      response_time_ms: number;
      status: Website_status;
      status_code: number;
      region_name: string;
      website_id: string;
    }[] = [];
    const messageIds: string[] = [];

    for (const msg of messages) {
      const website_id = msg.message.website_id as string;
      const websiteInfo = websiteInfoMap.get(website_id);

      if (!websiteInfo) {
        console.warn(`[SKIP] No matching website in DB for id: ${website_id}`);
        continue;
      }
      try {
        const record = {
          response_time_ms: parseInt(msg.message.response_time_ms as string),
          status: msg.message.status as Website_status,
          status_code: parseInt(msg.message.status_code as string),
          region_name: msg.message.region_name as string,
          website_id: msg.message.website_id as string,
        };

        if (msg.message.status !== "up") {
          const alertRecord = {
            email: websiteInfo?.email as string,
            stream_name: "alert",
            response_time_ms: msg.message.response_time_ms as string,
            status: msg.message.status as Website_status,
            status_code: msg.message.status_code as string,
            region_name: msg.message.region_name as string,
            website_id: msg.message.website_id as string,
          };
          await xAddToAlert(alertRecord);
        }

        // Optional: you could validate the fields further here
        if (!record.website_id || isNaN(record.response_time_ms)) {
          throw new Error("Invalid data");
        }

        records.push(record);
        messageIds.push(msg.id);
      } catch (err) {
        console.warn(`[SKIP] Invalid message: ${msg.id}`, err);
        // optionally ack here if you don't want it to retry
      }
    }

    if (records.length === 0) {
      continue; // nothing valid to insert
    }

    try {
      await prismaClient.website_tick.createMany({
        data: records,
        skipDuplicates: true,
      });
      await xACKBulk(STREAM_NAME, GROUP_NAME, messageIds);
    } catch (dbErr) {
      console.log("dbErr---->>>>>", dbErr);
      if (dbErr instanceof Prisma.PrismaClientKnownRequestError) {
        if (dbErr?.code === "P2003") {
          console.warn(
            `[SKIP] Foreign key violation encountered in bulk insert.`
          );
          // Optional: ack the message so it doesn't retry forever
          continue;
        }
      }
      // await xACK(REGION_ID, message_id);
      // console.error(`[DB ERROR] Saving tick for ${url} failed`, dbErr);
    }

    // const promise = filterResponse.map(async (p) => {
    //     await createWebsiteTick(
    //         p.id,
    //         // p.message.stream_name as string,
    //         parseInt(p.message.response_time_ms),
    //         p.message.status as Website_status,
    //         parseInt(p.message.status_code),
    //         p.message.region_id as string,
    //         p.message.website_id as string,
    //     )
    // });
    // await Promise.all(promise)

    // await xACKBulk(REGION_ID, filterResponse.map((e) => e.id));
  }
}

main();
