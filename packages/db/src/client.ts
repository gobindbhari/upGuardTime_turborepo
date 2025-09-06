import { PrismaClient } from "../generated/prisma";

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prismaClient = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production")
  globalForPrisma.prisma = prismaClient;

(async () => {
  try {
    await prismaClient.$connect();
    console.log("Connected to PostgreSQL ✅");
  } catch (err) {
    console.error("DB connection failed ❌", err);
  }
})();

// export default prismaClient;
// // export type { PrismaClientType };
// export * from '../generated/prisma';
