import dotenv from "dotenv";
dotenv.config();

export const PORT: string = process.env.PORT as string;

export const ACCESS_TOKEN_SECRET: string = process.env.ACCESS_TOKEN_SECRET as string;

export const JWT_SECRET: string = process.env.JWT_SECRET as string;



// if (!PORT) throw new Error("❌ PORT is not defined in .env");
if (!ACCESS_TOKEN_SECRET) throw new Error("❌ ACCESS_TOKEN_SECRET is not defined in .env");
if (!JWT_SECRET) throw new Error("❌ JWT_SECRET is not defined in .env");
