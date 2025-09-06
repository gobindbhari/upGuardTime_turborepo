import { createConsumerGroup } from "@repo/redis";
import type { Request, Response } from "express";
import ApiResponse from "../lib/ApiResponse.js";
import ApiError from "../lib/apiError.js";

export async function createRedisConsumerGroup(req: Request, res: Response) {
  const streamName = req.params.streamsName;
  const consumerGroupName = req.params.consumerGroupName;

  try {
    const result = await createConsumerGroup(streamName, consumerGroupName);
    if (result === "created" || result === "exists") {
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { stream: streamName, consumerGroup: consumerGroupName },
            result === "created" ? "Successfully created!" : "Already exists"
          )
        );
    }
    return res
      .status(500)
      .json(new ApiError(500, "Failed to create consumer group"));
  } catch (err) {
    const error = err as Error;
    res
      .status(500)
      .json(new ApiError(500, error.message || "Internal server error"));
    return;
  }
}
