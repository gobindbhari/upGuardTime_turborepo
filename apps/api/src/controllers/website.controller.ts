import type { Request, Response } from "express";
import { prismaClient } from "@repo/db";
import ApiError from "../lib/apiError.js";
import ApiResponse from "../lib/ApiResponse.js";


// create website
export async function createWebsite(req: Request, res: Response) {
    // console.log(req.originalUrl)
    const { url } = req.body
    if(!url){
        res.status(400).json( new ApiError(400, "url is missing"))
        return
    }
    const website = await prismaClient.website.create({
        data: {
            url: url,
            user_id: req.user.id
        }
    })
    res.status(200).json(new ApiResponse(200, {
        id: website.id
    }, "Successfully created website"))
}

// get all website
export async function getAllWebsite(req: Request, res: Response) {
    const website = await prismaClient.website.findMany()
    res.status(200).json(new ApiResponse(200, website, "all websites"))
}

// get all user's websites
export async function getAllUserWebsite(req: Request, res: Response) {
    const website = await prismaClient.website.findMany({
        where: {
            user_id: req.user.id
        },
        include: {
            website_ticks: {
                orderBy: {
                    createdAt: 'desc'
                },
                take: 1
            }
        }
    })
    res.status(200).json(new ApiResponse(200, website, "all my websites"))
}

// delete website by website Id
export async function deleteWebsiteById(req: Request, res: Response) {
    const websiteId = req.params.websiteId

    const exists = await prismaClient.website.findUnique({
        where: { id: websiteId },
    });
    console.log("Website exists?", !!exists);

    await prismaClient.website_tick.deleteMany({
        where: {
            website_id: websiteId,
        },
    });
    const website = await prismaClient.website.delete({
        where: {
            id: websiteId
        }
    })

    res.status(200).json(new ApiResponse(200, website, "deleted website"))
}

// check Status By WebsiteId
export async function checkStatusByWebsiteId(req: Request, res: Response) {

    if (!req.user || !req.user.id) {
        return res.status(401).json(new ApiError(401, 'Unauthorized: Missing user information.'));
    }
    const website = await prismaClient.website.findFirst({
        where: {
            user_id: req.user.id as string,
            id: req.params.websiteId
        },
        include: {
            website_ticks: {
                orderBy: [{
                    createdAt: 'desc',
                }],
                take: 10
            }

        }
    })
    // res.send(`${req.params.websiteId}`)
    if (!website) {
        res.status(409).json(new ApiError(409, 'websitw not found'))
    }
    res.status(200).json(new ApiResponse(200, website, 'Website status fetched successfully'))
}
