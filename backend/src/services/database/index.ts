export {
  default as prisma,
  connectDb,
  disconnectDb,
} from "./primsa";

export {
  savePodcasts,
  getPodcasts,
  getPodcastByItunesId,
  deleteAllPodcasts,
} from "./podcasts-prisma";
