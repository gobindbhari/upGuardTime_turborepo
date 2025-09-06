import type { Request, Response } from "express";
import { prismaClient } from "@repo/db";
import ApiError from "../lib/apiError.js";
import ApiResponse from "../lib/ApiResponse.js";


// create region
export async function createRegion(req: Request, res: Response) {
    const { region } = req.params;

    // Check if 'region' is missing (i.e., if no region is provided in the URL)
    if (!region) {
        return res.status(400).json(new ApiError(400, 'Region is required'));
    }

    try {
        // Create a new region with the provided 'region' name
        const data = await prismaClient.region.create({
            data: {
                name: region
            }
        });

        if (!data) {
            return res.status(400).json(new ApiError(400, 'Region not created, try again'));
        }

        // Respond with the created region
        return res.status(200).json(new ApiResponse(200, data, 'Region successfully created'));

    } catch (error) {
        return res.status(500).json(new ApiError(500, 'Internal server error'));
    }
}

// delete region
export async function deleteRegion(req: Request, res: Response) {
    const { regionName } = req.params;

    try {
        // First, find the region by name (you could also use other filtering)
        const region = await prismaClient.region.findFirst({
            where: {
                name: regionName
            }
        });

        if (!region) {
            return res.status(404).json(new ApiError(404, 'Region not found'));
        }

        // Now delete the region by its 'id'
        const deletedRegion = await prismaClient.region.delete({
            where: {
                id: region.id // Use the 'id' to delete
            }
        });

        res.status(200).json(new ApiResponse(200, deletedRegion, 'Region successfully deleted'));
    } catch (error) {
        return res.status(500).json(new ApiError(500, 'Internal server error'));
    }
}

// get all region
export async function getAllregion(req: Request, res: Response) {
    try {
        const data = await prismaClient.region.findMany({
            where: {
                name: {
                    not: ''
                }
            }
        });

        if (!data || data.length === 0) {
            res.status(400).json(new ApiError(400, 'No regions found, try again'));
            return;
        }

        res.status(200).json(new ApiResponse(200, data, 'Regions successfully retrieved'));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Internal server error'));
    }
}

