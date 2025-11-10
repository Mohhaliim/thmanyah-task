"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.savePodcasts = savePodcasts;
exports.getPodcasts = getPodcasts;
exports.searchPodcasts = searchPodcasts;
exports.getPodcastByItunesId = getPodcastByItunesId;
exports.deleteAllPodcasts = deleteAllPodcasts;
const primsa_1 = __importDefault(require("./primsa"));
async function savePodcasts(podcasts) {
    try {
        for (const podcast of podcasts) {
            await primsa_1.default.podcast.upsert({
                where: { itunesId: BigInt(podcast.collectionId) },
                update: {
                    name: podcast.collectionName,
                    artist: podcast.artistName,
                    artworkUrl: podcast.artworkUrl600,
                    feedUrl: podcast.feedUrl,
                },
                create: {
                    itunesId: BigInt(podcast.collectionId),
                    name: podcast.collectionName,
                    artist: podcast.artistName,
                    artworkUrl: podcast.artworkUrl600,
                    feedUrl: podcast.feedUrl,
                },
            });
        }
        console.log(`Saved ${podcasts.length} podcasts with Prisma`);
    }
    catch (error) {
        console.error("Error saving podcasts:", error);
        throw error;
    }
}
// Get all podcasts
async function getPodcasts() {
    try {
        const podcasts = await primsa_1.default.podcast.findMany({
            orderBy: { createdAt: "desc" },
        });
        return podcasts.map((podcast) => ({
            ...podcast,
            itunesId: Number(podcast.itunesId),
        }));
    }
    catch (error) {
        console.error("Error getting podcasts:", error);
        throw error;
    }
}
// Search podcasts with pagination
async function searchPodcasts(searchTerm, page = 1, limit = 12) {
    try {
        const skip = (page - 1) * limit;
        // Search by name or artist
        const [podcasts, total] = await Promise.all([
            primsa_1.default.podcast.findMany({
                where: {
                    OR: [
                        { name: { contains: searchTerm, mode: "insensitive" } },
                        { artist: { contains: searchTerm, mode: "insensitive" } },
                    ],
                },
                orderBy: { createdAt: "desc" },
                skip,
                take: limit,
            }),
            primsa_1.default.podcast.count({
                where: {
                    OR: [
                        { name: { contains: searchTerm, mode: "insensitive" } },
                        { artist: { contains: searchTerm, mode: "insensitive" } },
                    ],
                },
            }),
        ]);
        return {
            podcasts: podcasts.map((podcast) => ({
                ...podcast,
                itunesId: Number(podcast.itunesId),
            })),
            total,
            page,
            totalPages: Math.ceil(total / limit),
            hasMore: skip + podcasts.length < total,
        };
    }
    catch (error) {
        console.error("Error searching podcasts:", error);
        throw error;
    }
}
// Get single podcast by iTunes ID
async function getPodcastByItunesId(itunesId) {
    try {
        const podcast = await primsa_1.default.podcast.findUnique({
            where: { itunesId: BigInt(itunesId) },
        });
        if (!podcast)
            return null;
        return {
            ...podcast,
            itunesId: Number(podcast.itunesId),
        };
    }
    catch (error) {
        console.error("Error getting podcast:", error);
        throw error;
    }
}
// Delete all podcasts
async function deleteAllPodcasts() {
    try {
        await primsa_1.default.podcast.deleteMany();
        console.log("All podcasts deleted");
    }
    catch (error) {
        console.error("Error deleting podcasts:", error);
        throw error;
    }
}
