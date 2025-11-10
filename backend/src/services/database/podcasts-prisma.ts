import prisma from "./primsa";
import { ItunesPodcast } from "../../types";

export async function savePodcasts(podcasts: ItunesPodcast[]): Promise<void> {
  try {
    for (const podcast of podcasts) {
      await prisma.podcast.upsert({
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
  } catch (error) {
    console.error("Error saving podcasts:", error);
    throw error;
  }
}

// Get all podcasts
export async function getPodcasts() {
  try {
    const podcasts = await prisma.podcast.findMany({
      orderBy: { createdAt: "desc" },
    });

    return podcasts.map((podcast) => ({
      ...podcast,
      itunesId: Number(podcast.itunesId),
    }));
  } catch (error) {
    console.error("Error getting podcasts:", error);
    throw error;
  }
}

// Get single podcast by iTunes ID
export async function getPodcastByItunesId(itunesId: number) {
  try {
    const podcast = await prisma.podcast.findUnique({
      where: { itunesId: BigInt(itunesId) },
    });

    if (!podcast) return null;

    return {
      ...podcast,
      itunesId: Number(podcast.itunesId),
    };
  } catch (error) {
    console.error("Error getting podcast:", error);
    throw error;
  }
}

// Delete all podcasts
export async function deleteAllPodcasts(): Promise<void> {
  try {
    await prisma.podcast.deleteMany();
    console.log("All podcasts deleted");
  } catch (error) {
    console.error("Error deleting podcasts:", error);
    throw error;
  }
}
