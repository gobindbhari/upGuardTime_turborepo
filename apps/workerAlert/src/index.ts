import {
  createXReadGroup,
  ensureGroup,
  xACK,
  xACKBulk,
  xAddToAlert,
} from "@repo/redis";
import { RedisStreamResponse } from "@repo/types/types";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const GROUP_NAME = process.env.GROUP_NAME || "alerter"
const WORKER_ID = process.env.WORKER_ID || "1"
const STREAM_NAME = "alert";

const EMAIL_USER = process.env.EMAIL_USER!;
const EMAIL_PASS = process.env.EMAIL_PASS!;

const REDIS_URL = process.env.REDIS_URL!;

if (!GROUP_NAME) {
  throw new Error("CONSUMER GROUP not provided");
}

if (!WORKER_ID) {
  throw new Error("WORKER not provided");
}

if (!EMAIL_USER || !EMAIL_PASS) {
  throw new Error("Please provide email credentials");
}

if (!REDIS_URL) {
  throw new Error("Redis URL not provided");
}

// SMTP transporter config
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST!,
//   port: Number(process.env.SMTP_PORT!) || 587,
//   secure: false, // use true for port 465
//   auth: {
//     user: process.env.SMTP_USER!,
//     pass: process.env.SMTP_PASS!,
//   },
// });

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmail(to: string, subject: string, text: string) {
  await transporter.sendMail({
    from: `"Website Monitor" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text,
  });
}

async function main() {
  await ensureGroup(STREAM_NAME, GROUP_NAME);
  while (1) {
    const response: RedisStreamResponse[] = await createXReadGroup(
      GROUP_NAME,
      WORKER_ID,
      STREAM_NAME
    );

    if (!response || response.length === 0 || !response[0]?.messages) {
      continue;
    }

    const messages = response[0].messages;

    // const filterResponse = messages.map((msg) => ({
    //   id: msg.id,
    //   message: {
    //     email: msg.message.email,
    //     response_time_ms: msg.message.response_time_ms,
    //     status: msg.message.status,
    //     status_code: msg.message.status_code,
    //     region_id: msg.message.region_id,
    //     website_id: msg.message.website_id,
    //   },
    // }));

    const messageIds: string[] = [];

    for (const msg of messages) {
      const email = msg.message.email as string | undefined;
      const website_id = msg.message.website_id;
      const status = msg.message.status;
      const status_code = msg.message.status_code;
      const region_id = msg.message.region_id;
      const response_time = msg.message.response_time_ms;

      if (!email) {
        console.warn(`[SKIP] Missing email in alert message: ${msg.id}`);
        continue;
      }

      try {
        const subject = `Website Alert: ${website_id} is ${status}`;
        const body = `Website ID: ${website_id}
            Status: ${status}
            Status Code: ${status_code}
            Region: ${region_id}
            Response Time: ${response_time}ms`;

        await sendEmail(email, subject, body);
        console.log(`[ALERT SENT] to ${email} for website ${website_id}`);

        messageIds.push(msg.id);
      } catch (err) {
        console.error(`[ERROR] Sending email failed for ${msg.id}`, err);
      }
    }

    if (messageIds.length > 0) {
      await xACKBulk(STREAM_NAME, GROUP_NAME, messageIds);
      console.log(`[ACK] ${messageIds.length} alert messages acknowledged`);
    }
  }
}

main();
