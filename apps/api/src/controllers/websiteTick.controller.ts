import type { Request, Response } from "express";
import { prismaClient } from "@repo/db";
import ApiError from "../lib/apiError.js";
import ApiResponse from "../lib/ApiResponse.js";



// get All Website_Ticks
export async function getAllWebsiteTicks(req: Request, res: Response) {
    try {
        const data = await prismaClient.website_tick.findMany({
            include: {
                Region: true,
                Website: true,
            },
            orderBy: {
                createdAt: 'desc'
            },
        });

        if (!data || data.length === 0) {
            res.status(400).json(new ApiError(400, 'No website_ticks found, try again'));
            return;
        }

        res.status(200).json(new ApiResponse(200, data, 'Website ticks successfully retrieved'));
    } catch (error) {
        console.error('Error fetching website_ticks:', error);
        res.status(500).json(new ApiError(500, 'Internal server error'));
    }
}
