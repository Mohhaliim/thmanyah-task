"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDb = connectDb;
exports.disconnectDb = disconnectDb;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient({
    log: ["query", "info", "warn", "error"],
});
exports.default = prisma;
async function connectDb() {
    try {
        await prisma.$connect();
        console.log("Prisma connected to database");
    }
    catch (error) {
        console.error("Prisma connection error:", error);
        throw error;
    }
}
async function disconnectDb() {
    await prisma.$disconnect();
    console.log("Prisma disconnected");
}
