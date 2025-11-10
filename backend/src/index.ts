import dotenv from "dotenv";
dotenv.config();

import Fastify from "fastify";
import cors from "@fastify/cors";
import searchRoutes from "./routes/search";
import podcastRoutes from "./routes/podcast";
import { connectDb, disconnectDb } from "./services/database";

const fastify = Fastify({
  logger: true,
});

// Enable frontend calls
fastify.register(cors, {
  origin: "http://localhost:3000",
});

fastify.register(searchRoutes, { prefix: "/api" });
fastify.register(podcastRoutes, { prefix: "/api" });

const start = async () => {
  try {
    await connectDb();

    const port = parseInt(process.env.PORT || "3001");
    await fastify.listen({ port, host: "0.0.0.0" });

    console.log("Server running on http://localhost:3001");
  } catch (err) {
    fastify.log.error(err);
    await disconnectDb();
    process.exit(1);
  }
};

process.on("SIGINT", async () => {
  console.log("Shutting down gracefully...");
  await disconnectDb();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("Shutting down gracefully...");
  await disconnectDb();
  process.exit(0);
});

start();
