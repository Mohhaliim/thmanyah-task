"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = searchRoutes;
const itunes_1 = require("../services/itunes");
const database_1 = require("../services/database");
async function searchRoutes(fastify) {
    fastify.get("/search", async (request, reply) => {
        const { term } = request.query;
        if (!term || term.trim() === "") {
            return reply.code(400).send({
                error: "Search term is required",
                message: "Please provide a search term: ?term=yourSearch",
            });
        }
        try {
            const page = parseInt(request.query.page || "1");
            const limit = parseInt(request.query.limit || "12");
            console.log(`Searching for: "${term}" (page: ${page}, limit: ${limit})`);
            // First, search iTunes and save to database
            const itunesResults = await (0, itunes_1.searchItunes)(term);
            if (itunesResults.length > 0) {
                await (0, database_1.savePodcasts)(itunesResults);
            }
            // Then retrieve matching podcasts from database with pagination
            const result = await (0, database_1.searchPodcasts)(term, page, limit);
            if (result.total === 0) {
                return reply.send({
                    message: "No podcasts found",
                    podcasts: [],
                    total: 0,
                    page: 1,
                    totalPages: 0,
                    hasMore: false,
                });
            }
            // Return paginated results
            return reply.send({
                message: `Found ${result.total} podcasts`,
                ...result,
            });
        }
        catch (error) {
            console.error("Search error:", error);
            return reply.code(500).send({
                error: "Internal server error",
                message: "Failed to search podcasts",
            });
        }
    });
}
