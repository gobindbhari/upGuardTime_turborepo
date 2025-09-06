import { prismaClient } from "@repo/db";
import { xAddBluckUpTime } from "@repo/redis";
import dotenv from "dotenv"
dotenv.config()


interface websiteEvent {
  url: string;
  id: string;
}


const STREAM_NAME = process.env.STREAM_NAME || "uptime";
const REDIS_URL = process.env.REDIS_URL!;
const DURATION = process.env.DURATION || 1;

if (!STREAM_NAME) {
  throw new Error("STREAM NAME not provided");
}

if (!REDIS_URL) {
  throw new Error("Redis URL not provided");
}

if (!DURATION || isNaN(DURATION as number)) {
  throw new Error("❌ DURATION not provided or invalid");
}

// while(1) {
async function main() {
  const websites = await prismaClient.website.findMany({
    select: {
      id: true,
      url: true,
      user_id: true,
    },
  });

  console.log("websites.length ==>", websites.length);
  console.log("websites ==>", websites);
  console.log("STREAM_NAME ==>", STREAM_NAME);

  await xAddBluckUpTime(
    STREAM_NAME,
    websites.map((w: websiteEvent) => ({
      url: w.url,
      website_id: w.id,
    })),
  );
}

setInterval(async () => {
  await main();
// }, 30 * 1000);
}, (DURATION as number) * 60 * 1000)

await main();
