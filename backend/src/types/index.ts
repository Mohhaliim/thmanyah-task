export interface ItunesPodcast {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl600: string;
  feedUrl: string;
}

export interface ItunesPodcastDetailed extends ItunesPodcast {
  trackCount?: number;
  releaseDate?: string;
  primaryGenreName?: string;
  genres?: string[];
  contentAdvisoryRating?: string;
  collectionViewUrl?: string;
  description?: string;
}

export interface ItunesSearchResponse {
  resultCount: number;
  results: ItunesPodcast[];
}

export interface ItunesLookupResponse {
  resultCount: number;
  results: ItunesPodcastDetailed[];
}

export interface Podcast {
  id?: number;
  itunes_id: number;
  name: string;
  artist: string;
  artwork_url: string;
  feed_url: string;
  created_at?: Date;
}
