import axios, { CancelTokenSource } from 'axios';
import { SearchResponse, AnimeDetailResponse } from '../types/anime';

const API_BASE_URL = 'https://api.jikan.moe/v4';

// Store the cancel token source for search requests
let cancelTokenSource: CancelTokenSource | null = null;

export const animeAPI = {
  // Search anime with cancellation support
  searchAnime: async (query: string, page: number = 1): Promise<SearchResponse> => {
    // Cancel previous request if it exists
    if (cancelTokenSource) {
      cancelTokenSource.cancel('New search initiated');
    }

    // Create new cancel token
    cancelTokenSource = axios.CancelToken.source();

    try {
      const response = await axios.get<SearchResponse>(`${API_BASE_URL}/anime`, {
        params: {
          q: query,
          page: page,
          limit: 20
        },
        cancelToken: cancelTokenSource.token
      });
      cancelTokenSource = null;
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        throw new Error('Request cancelled');
      }
      throw error;
    }
  },

  // Get anime details by ID
  getAnimeById: async (id: number): Promise<AnimeDetailResponse> => {
    const response = await axios.get<AnimeDetailResponse>(`${API_BASE_URL}/anime/${id}`);
    return response.data;
  }
};

