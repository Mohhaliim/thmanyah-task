import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { searchItunes } from "../services/itunes";
import { savePodcasts, getPodcasts } from "../services/database";

interface SearchQuery {
  term: string;
}

export default async function searchRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/search",
    async (
      request: FastifyRequest<{ Querystring: SearchQuery }>,
      reply: FastifyReply
    ) => {
      const { term } = request.query;

      if (!term || term.trim() === "") {
        return reply.code(400).send({
          error: "Search term is required",
          message: "Please provide a search term: ?term=yourSearch",
        });
      }

      try {
        console.log(`Searching for: "${term}"`);

        //serach itunes
        const itunesResults = await searchItunes(term);

        if (itunesResults.length === 0) {
          return reply.send({
            message: "No podcasts found",
            podcasts: [],
          });
        }

        //save to database
        await savePodcasts(itunesResults);

        //retireve saved podcasts
        const savedPodcasts = await getPodcasts();

        //return results
        return reply.send({
          message: `Found ${itunesResults.length} podcasts`,
          count: savedPodcasts.length,
          podcasts: savedPodcasts,
        });
      } catch (error) {
        console.error("Search error:", error);
        return reply.code(500).send({
          error: "Internal server error",
          message: "Failed to search podcasts",
        });
      }
    }
  );
}
