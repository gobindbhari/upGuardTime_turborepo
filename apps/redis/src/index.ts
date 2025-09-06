//   1. step craete a connection
import type {
  RedisStreamResponse,
  websiteEvent,
  websiteSaveEvent,
} from "@repo/types/types";
import dotenv from "dotenv";
dotenv.config();

const REDIS_URL = process.env.REDIS_URL!;
const ISCLUSTER = process.env.ISCLUSTER === "true";

if (!REDIS_URL) {
  throw new Error("Redis URL not provided");
}

import { createClient, createCluster, RedisClientType, RedisClusterType } from "redis";

let client: RedisClientType | RedisClusterType;

if (ISCLUSTER) {
  //  Cluster mode
  client = createCluster({
    rootNodes: [{ url: REDIS_URL }],
  });
} else {
  //  Single instance mode
  client = createClient({ url: REDIS_URL });
}

client.on("error", (err: Error) => console.log("Redis Client Error", err));

await client.connect();
console.log("redis connected");

// const stream_name = "upGuard:uptime";

//  2.1 step cREATE STREAMS AND GROUPS

export async function createConsumerGroup(
  stream_name: string,
  group_name: string
) {
  try {
    await client.xGroupCreate(
      `upGuard:${stream_name}`,
      group_name,
      "$", // start at last entry (only new messages)
      { MKSTREAM: true } // create stream if it doesn't exist
    );
    console.log(
      `Consumer group "${group_name}" created on stream "upGuard:${stream_name}"`
    );
    return "created";
  } catch (err) {
    const error = err as Error;
    if (error.message.includes("BUSYGROUP")) {
      console.log(`Consumer group "${group_name}" already exists`);
      return "exists";
    }
    return "failed";
  }
}

//  2.2 step write functions to push and pop

async function xAdd({ stream_name, url, website_id }: websiteEvent) {
  await client.xAdd(
    // "upGuard:uptime"
    `upGuard:${stream_name}`,
    "*",
    {
      url,
      website_id,
    }
  );
}

export async function xAddToSave({
  stream_name,
  response_time_ms,
  status,
  status_code,
  region_name,
  website_id,
}: websiteSaveEvent) {
  await client.xAdd(`upGuard:${stream_name}`, "*", {
    response_time_ms,
    status,
    status_code,
    region_name,
    website_id,
  });
}

export async function xAddToAlert({
  email,
  stream_name,
  response_time_ms,
  status,
  status_code,
  region_name,
  website_id,
}: websiteSaveEvent) {
  await client.xAdd(
    // "upGuard:uptime"
    `upGuard:${stream_name}`,
    "*",
    {
      email: email as string,
      response_time_ms,
      status,
      status_code,
      region_name,
      website_id,
    }
  );
}

export async function xAddBluckUpTime(
  stream_name: string,
  data: websiteEvent[]
) {
  for (let i = 0; i < data.length; i++) {
    await xAdd({
      stream_name: stream_name,
      url: data[i]?.url as string,
      website_id: data[i]?.website_id as string,
      // user_id: data[i]?.user_id as string,
    });
  }
}

export async function createXReadGroup(
  consumer_group: string,
  worker_id: string,
  stream_name: string
) {
  const res = await client.xReadGroup(
    consumer_group,
    worker_id,
    {
      key: `upGuard:${stream_name}`,
      id: ">",
    },
    {
      COUNT: 5,
    }
  );

  if (!res) return [];

  return res as RedisStreamResponse[];
}

export async function xACK(
  stream_name: string,
  consumer_group: string,
  eventId: string
) {
  await client.xAck(stream_name, consumer_group, eventId);
}

export async function getQueueStats(stream: string, group: string) {
  // total number of messages in stream
  const totalMessages = await client.xLen(`upGuard:${stream}`);

  // pending messages info (delivered but not acked in this group)
  const pendingInfo = await client.xPending(`upGuard:${stream}`, group);

  return {
    totalMessages,
    pendingInfo: pendingInfo,
    consumers: pendingInfo.consumers, // per-consumer breakdown
  };
}

export async function ensureGroup(stream: string, group: string) {
  // await client.xGroupDestroy(`upGuard:${stream}`, "india");
  try {
    // Create group starting from the beginning ("0")
    await client.xGroupCreate(`upGuard:${stream}`, group, "0", {
      MKSTREAM: true,
    });
    console.log(
      `Consumer group '${group}' created on stream 'upGuard:${stream}' ✅`
    );
  } catch (err: any) {
    if (err.message.includes("BUSYGROUP")) {
      console.log(
        `Consumer group '${group}' already exists on 'upGuard:${stream}' ✅`
      );
    } else {
      // throw err; // unexpected error
      console.log("err ----->>>>", err);
    }
  }
}

export async function xACK_Bulk(
  stream_name: string,
  consumer_group: string,
  eventIds: string[]
) {
  await Promise.all(
    eventIds.map((id) => xACK(`upGuard:${stream_name}`, consumer_group, id))
  );
}

export async function xACKBulk(
  streamName: string,
  groupName: string,
  messageIds: string[]
): Promise<void> {
  if (!messageIds || messageIds.length === 0) return;

  try {
    // First ACK the messages (remove from PEL for the consumer group)
    await xACK_Bulk(streamName, groupName, messageIds);

    // Then delete messages permanently from stream
    await Promise.all(
      messageIds.map((id) => client.xDel(`upGuard:${streamName}`, id))
    );

    console.log(
      `[CLEANUP] Acked and deleted ${messageIds.length} messages from ${streamName}`
    );
  } catch (err) {
    console.error(
      `[ERROR] Failed to ack/delete messages from ${streamName}`,
      err
    );
  }
}

//  for reset redis
// export async function resetRedis() {
//   if (!client) {
//     throw new Error("Redis client is not initialized");
//   }

//   // ensure connected
//   if (typeof client.connect === "function") {
//     try {
//       if ((client as any).isOpen !== true) {
//         await client.connect();
//       }
//     } catch (err) {
//       console.error("❌ Failed to connect Redis:", err);
//       throw err;
//     }
//   }

//   // Flush DB
//   await client.flushDb();
//   // OR flush all DBs
//   // await client.flushAll();

//   console.log("✅ Redis fully reset!");
// }

// Example usage:
// resetRedis().then(() => process.exit(0));
