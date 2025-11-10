import { ItunesSearchResponse, ItunesPodcast, ItunesLookupResponse, ItunesPodcastDetailed } from "../types";

export async function searchItunes(term: string): Promise<ItunesPodcast[]> {
  try {
    const encodedTerm = encodeURIComponent(term);
    const url = `https://itunes.apple.com/search?term=${encodedTerm}&entity=podcast&limit=20`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`iTunes API error: ${response.status}`);
    }

    const data = (await response.json()) as ItunesSearchResponse;

    return data.results;
  } catch (err) {
    throw err;
  }
}

export async function lookupPodcast(itunesId: number): Promise<ItunesPodcastDetailed | null> {
  try {
    const url = `https://itunes.apple.com/lookup?id=${itunesId}&entity=podcast`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`iTunes API error: ${response.status}`);
    }

    const data = (await response.json()) as ItunesLookupResponse;

    if (data.results.length === 0) {
      return null;
    }

    return data.results[0];
  } catch (err) {
    throw err;
  }
}
