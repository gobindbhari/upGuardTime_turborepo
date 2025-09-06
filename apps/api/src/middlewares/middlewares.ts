import type { NextFunction, Response, Request } from "express";
import { prismaClient } from "@repo/db";
import jwt from "jsonwebtoken";
import { UserType } from "../lib/types.js";
import { JWT_SECRET } from "../lib/constants.js";
import ApiError from "../lib/apiError.js";


declare global {
  namespace Express {
    interface Request {
      user?: UserType;
    }
  }
}

export const verifyJWT = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const T = (req.headers as any)["authorization"];
    // const j = req.headers['Authorization']
    // console.log('req.headers', req.headers)
    // console.log('token jwt---t', T)
    // console.log( 'token jwt---j', j)
    const token = ((req.headers as any)["authorization"] as string).split(
      " "
    )[1];

    console.log("token jwt---token+++++++", token);
    if (!token) {
      res
        .status(401)
        .json({ message: "Access Denied.  Unauthorizated request" });
      return;
    }
    //  const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
    console.log("decoded in jwt---------------------------", decoded);

    const user = await prismaClient.user.findFirst({
      where: {
        id: decoded?.id,
      },
    });
    // .select("-refresh_token ")

    console.log("user---------------------------", user);
    if (!user) {
      console.log("user not available");
      res.status(401).json(new ApiError(401, "Invalid Access Token"));
      return;
    }

    // if(req.user !== null && req.user !== undefined) {

    req.user = user;
    console.log("passed in jwt---------------------------", user);
    next();
    // }
    // res.json({msg: "not"})
  } catch (error) {
    console.log("not passed in jwt---------------------------", error);
    const errorMessage =
      error instanceof Error ? error.message : "Invalid token";
    res.status(401).json(new ApiError(401, errorMessage));
    return;
  }
};

export default verifyJWT;
