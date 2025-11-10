"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = podcastRoutes;
const itunes_1 = require("../services/itunes");
async function podcastRoutes(fastify) {
    fastify.get("/podcast/:itunesId", async (request, reply) => {
        const { itunesId } = request.params;
        const id = parseInt(itunesId, 10);
        if (isNaN(id)) {
            return reply.code(400).send({
                error: "Invalid iTunes ID",
                message: "iTunes ID must be a valid number",
            });
        }
        try {
            console.log(`Looking up podcast with iTunes ID: ${id}`);
            const podcastDetails = await (0, itunes_1.lookupPodcast)(id);
            if (!podcastDetails) {
                return reply.code(404).send({
                    error: "Podcast not found",
                    message: "No podcast found with the provided iTunes ID",
                });
            }
            // Transform to camelCase for frontend
            return reply.send({
                itunesId: podcastDetails.collectionId,
                name: podcastDetails.collectionName,
                artist: podcastDetails.artistName,
                artworkUrl: podcastDetails.artworkUrl600,
                feedUrl: podcastDetails.feedUrl,
                trackCount: podcastDetails.trackCount,
                releaseDate: podcastDetails.releaseDate,
                primaryGenre: podcastDetails.primaryGenreName,
                genres: podcastDetails.genres,
                contentAdvisory: podcastDetails.contentAdvisoryRating,
                viewUrl: podcastDetails.collectionViewUrl,
                description: podcastDetails.description,
            });
        }
        catch (error) {
            console.error("Podcast lookup error:", error);
            return reply.code(500).send({
                error: "Internal server error",
                message: "Failed to fetch podcast details",
            });
        }
    });
}
