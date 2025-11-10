import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { searchItunes } from "../services/itunes";
import { savePodcasts, searchPodcasts } from "../services/database";

interface SearchQuery {
  term: string;
  page?: string;
  limit?: string;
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
        const page = parseInt(request.query.page || "1");
        const limit = parseInt(request.query.limit || "12");

        console.log(`Searching for: "${term}" (page: ${page}, limit: ${limit})`);

        // First, search iTunes and save to database
        const itunesResults = await searchItunes(term);

        if (itunesResults.length > 0) {
          await savePodcasts(itunesResults);
        }

        // Then retrieve matching podcasts from database with pagination
        const result = await searchPodcasts(term, page, limit);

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
