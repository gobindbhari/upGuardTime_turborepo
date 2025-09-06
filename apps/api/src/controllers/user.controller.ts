import type { Request, Response } from "express";
import { prismaClient } from "@repo/db";
import ApiError from "../lib/apiError.js";
import { comparePassword, hashPassword } from "../lib/helperFc.js";
import ApiResponse from "../lib/ApiResponse.js";
import { JWT_SECRET } from "../lib/constants.js";
import jwt from "jsonwebtoken";


// Create user route
export async function createUser(req: Request, res: Response) {
    const { email, password, user_name } = req.body;

    if (!email || !password) {
        return res.status(400).json(new ApiError(400, 'Email and password are required'));
    }

    const userExists = await prismaClient.user.findFirst({ where: { email } });

    if (userExists) {
        return res.status(409).json(new ApiError(409, 'User with this email already exists'));
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await prismaClient.user.create({
        data: {
            email,
            password: hashedPassword,
            user_name,
        }
    });

    res.status(201).json(new ApiResponse(201, newUser, 'User created successfully'));
};

// Login user route
export async function loginUser(req: Request, res: Response) {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400).json(new ApiError(400, 'Email and password are required'));
        return
    }

    const user = await prismaClient.user.findFirst({
        where: { email: email as string }
    });

    if (!user) {
        return res.status(404).json(new ApiError(404, 'User not found'));
    }

    const isPasswordCorrect = await comparePassword(password, user.password);

    if (!isPasswordCorrect) {
        return res.status(401).json(new ApiError(401, 'Invalid credentials'));
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '48h' });

    res.status(200).json(new ApiResponse(200, { token }, 'Login successful'));
};
