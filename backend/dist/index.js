"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const search_1 = __importDefault(require("./routes/search"));
const podcast_1 = __importDefault(require("./routes/podcast"));
const database_1 = require("./services/database");
const fastify = (0, fastify_1.default)({
    logger: true,
});
// Enable frontend calls
fastify.register(cors_1.default, {
    origin: "http://localhost:3000",
});
fastify.register(search_1.default, { prefix: "/api" });
fastify.register(podcast_1.default, { prefix: "/api" });
const start = async () => {
    try {
        await (0, database_1.connectDb)();
        const port = parseInt(process.env.PORT || "3001");
        await fastify.listen({ port, host: "0.0.0.0" });
        console.log("Server running on http://localhost:3001");
    }
    catch (err) {
        fastify.log.error(err);
        await (0, database_1.disconnectDb)();
        process.exit(1);
    }
};
process.on("SIGINT", async () => {
    console.log("Shutting down gracefully...");
    await (0, database_1.disconnectDb)();
    process.exit(0);
});
process.on("SIGTERM", async () => {
    console.log("Shutting down gracefully...");
    await (0, database_1.disconnectDb)();
    process.exit(0);
});
start();
