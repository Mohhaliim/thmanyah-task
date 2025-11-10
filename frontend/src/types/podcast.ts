export interface Podcast {
  id: number;
  itunesId: number;
  name: string;
  artist: string;
  artworkUrl: string | null;
  feedUrl: string | null;
  createdAt: string;
}

export interface PodcastDetailed {
  itunesId: number;
  name: string;
  artist: string;
  artworkUrl: string;
  feedUrl: string;
  trackCount?: number;
  releaseDate?: string;
  primaryGenre?: string;
  genres?: string[];
  contentAdvisory?: string;
  viewUrl?: string;
  description?: string;
}

export interface SearchResponse {
  message: string;
  podcasts: Podcast[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export interface SearchError {
  error: string;
  message?: string;
}
