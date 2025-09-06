import {
  createXReadGroup,
  ensureGroup,
  getQueueStats,
  xACK,
  xACKBulk,
  xAddToSave,
} from "@repo/redis";

import { RedisStreamResponse, websiteSaveEvent } from "@repo/types/types";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const REGION_NAME = process.env.REGION_NAME || "india"; // CONSUMER GROUP NAME
const WORKER_ID = process.env.WORKER_ID || "1";
const STREAM_NAME = process.env.STREAM_NAME || "uptime";
const DB_STREAM_NAME = process.env.DB_STREAM_NAME || "saveToDb";

const REDIS_URL = process.env.REDIS_URL;

if (!REGION_NAME) {
  throw new Error("CONSUMER GROUP not provided");
}

if (!DB_STREAM_NAME) {
  throw new Error("DB_STREAM_NAME not provided, where data will be saved");
}

if (!WORKER_ID) {
  throw new Error("WORKER not provided");
}

if (!REDIS_URL) {
  throw new Error("Redis URL not provided");
}

async function main() {
  await ensureGroup(STREAM_NAME, REGION_NAME);
  // console.log("STREAM_NAME ==>", STREAM_NAME);
  // console.log("REGION_NAME ==>", REGION_NAME);

  while (1) {

    const response: RedisStreamResponse[] = await createXReadGroup(
      REGION_NAME,
      WORKER_ID,
      STREAM_NAME
    );

    // const stats = await getQueueStats(STREAM_NAME, REGION_NAME);
    // console.log("Queue Stats:", stats);

    if (!response || response.length === 0 || !response[0]?.messages) {
      continue;
    }
    console.log("response ==>", response);
    console.log("response[0]?.messages[0] ==>", response[0]?.messages[0]);

    const filterResponse: {
      id: string;
      message: { url: string; website_id: string };
    }[] = [];

    for (const msg of response[0]?.messages || []) {
      if (!msg.message.url) {
        console.warn(`[SKIP] Message without URL:`, msg);
        continue; // works fine in a loop
      }

      filterResponse.push({
        id: msg.id,
        message: {
          url: msg.message.url as string,
          website_id: msg.message.website_id as string,
          // user_id: msg.message.user_id as string,
        },
      });
    }

    await xACKBulk(
      STREAM_NAME,
      REGION_NAME,
      filterResponse.map((e) => e.id)
    );

    const promise = filterResponse.map(async (p) => {
      await createWebsiteTick(
        p.message.url,
        p.message.website_id,
        // p.message.user_id,
        p.id
      );
    });
    await Promise.all(promise);

    await xACKBulk(
      STREAM_NAME,
      REGION_NAME,
      filterResponse.map((e) => e.id)
    );
  }
}

main();

async function createWebsiteTick(
  url: string,
  website_id: string,
  // user_id: string,
  message_id: string
) {
  const startTime = Date.now();

  let status_code = 0;
  let isDown = false;

  try {
    console.log("url ==>", url);
    const res = await axios.get(url, { timeout: 5000 }); // set timeout

    status_code = res.status;
    isDown = false;
  } catch (error: any) {
    // Catch things like 429, timeouts, DNS failures, etc.
    isDown = true;

    if (error.response) {
      status_code = error.response.status;
    } else {
      status_code = 0; // No HTTP response received
    }

    // Optional: You can log blocked URLs
    console.warn(`[WARN] Failed to fetch: ${url} — code: ${status_code}`);
  }

  const endTime = Date.now();

  const resdata: websiteSaveEvent = {
    // stream_name: "saveToDb",
    stream_name: DB_STREAM_NAME,
    response_time_ms: String(endTime - startTime),
    status: isDown ? "down" : "up",
    status_code: String(status_code),
    region_name: REGION_NAME,
    website_id,
  };

  await xAddToSave(resdata);

  await xACK(STREAM_NAME, REGION_NAME, message_id);
  // try {
  //     await prismaClient.website_tick.create({
  //         data: {
  //             response_time_ms: endTime - startTime,
  //             status: isDown ? "down" : "up",
  //             status_code,
  //             region_id: REGION_ID,
  //             website_id,
  //         },
  //     });
  //     await xACK(REGION_ID, message_id);
  // } catch (dbErr) {
  //     if (dbErr instanceof Prisma.PrismaClientKnownRequestError) {
  //         if (dbErr.code === "P2003") {
  //             console.warn(`[SKIP] Foreign key violation for website_id: ${website_id}`);
  //             // Optional: ack the message so it doesn't retry forever
  //             // await xAck(REGION_ID, website_id); // or use msg ID if different
  //             return;
  //         }
  //     }
  //     // await xACK(REGION_ID, message_id);
  //     console.error(`[DB ERROR] Saving tick for ${url} failed`, dbErr);
  // }
}
