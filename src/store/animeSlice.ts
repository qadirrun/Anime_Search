import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Anime } from '../types/anime';
import { animeAPI } from '../services/api';

interface AnimeState {
  searchResults: Anime[];
  selectedAnime: Anime | null;
  loading: boolean;
  detailLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  searchQuery: string;
}

const initialState: AnimeState = {
  searchResults: [],
  selectedAnime: null,
  loading: false,
  detailLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  hasNextPage: false,
  searchQuery: ''
};

// Async thunks
export const searchAnime = createAsyncThunk(
  'anime/search',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const response = await animeAPI.searchAnime(query, page);
      return response;
    } catch (error: any) {
      if (error.message === 'Request cancelled') {
        return rejectWithValue('cancelled');
      }
      return rejectWithValue(error.message || 'Failed to search anime');
    }
  }
);

export const fetchAnimeById = createAsyncThunk(
  'anime/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await animeAPI.getAnimeById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch anime details');
    }
  }
);

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearSelectedAnime: (state) => {
      state.selectedAnime = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    // Search anime
    builder
      .addCase(searchAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.data;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.last_visible_page;
        state.hasNextPage = action.payload.pagination.has_next_page;
      })
      .addCase(searchAnime.rejected, (state, action) => {
        state.loading = false;
        // Don't set error for cancelled requests
        if (action.payload !== 'cancelled') {
          state.error = action.payload as string;
        }
      });

    // Fetch anime by ID
    builder
      .addCase(fetchAnimeById.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(fetchAnimeById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedAnime = action.payload;
      })
      .addCase(fetchAnimeById.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setSearchQuery, clearSelectedAnime, clearError } = animeSlice.actions;
export default animeSlice.reducer;

