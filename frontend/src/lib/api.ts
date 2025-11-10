import { SearchResponse, PodcastDetailed } from '@/types/podcast';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function searchPodcasts(
  searchTerm: string,
  page: number = 1,
  limit: number = 12
): Promise<SearchResponse> {
  if (!searchTerm.trim()) {
    throw new Error('Search term cannot be empty');
  }

  try {
    const url = `${API_BASE_URL}/api/search?term=${encodeURIComponent(searchTerm)}&page=${page}&limit=${limit}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('No podcasts found');
      }
      if (response.status >= 500) {
        throw new Error('Server error. Please try again later.');
      }
      throw new Error(`Error: ${response.statusText}`);
    }

    const data: SearchResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch podcasts. Please check your connection.');
  }
}

export async function getPodcastDetails(itunesId: number): Promise<PodcastDetailed> {
  try {
    const url = `${API_BASE_URL}/api/podcast/${itunesId}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Podcast not found');
      }
      if (response.status >= 500) {
        throw new Error('Server error. Please try again later.');
      }
      throw new Error(`Error: ${response.statusText}`);
    }

    const data: PodcastDetailed = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch podcast details. Please check your connection.');
  }
}
