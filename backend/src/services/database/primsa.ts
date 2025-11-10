import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export default prisma;

export async function connectDb() {
  try {
    await prisma.$connect();
    console.log("Prisma connected to database");
  } catch (error) {
    console.error("Prisma connection error:", error);
    throw error;
  }
}

export async function disconnectDb() {
  await prisma.$disconnect();
  console.log("Prisma disconnected");
}
