import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { getApiError } from '../../utils/validation';

const initialState = {
  stores: [],
  loading: false,
  error: null,
  message: null
};

export const fetchStores = createAsyncThunk('stores/fetch', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/stores', { params });
    return data.stores;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const submitStoreRating = createAsyncThunk('stores/rate', async ({ storeId, rating }, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/stores/${storeId}/ratings`, { rating });
    return { storeId, ...data.store, message: data.message };
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

const storesSlice = createSlice({
  name: 'stores',
  initialState,
  reducers: {
    clearStoreMessage: (state) => {
      state.error = null;
      state.message = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        state.loading = false;
        state.stores = action.payload;
      })
      .addCase(fetchStores.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(submitStoreRating.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(submitStoreRating.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        const index = state.stores.findIndex((store) => store.id === Number(action.payload.storeId));
        if (index !== -1) {
          state.stores[index].overallRating = action.payload.overallRating;
          state.stores[index].totalRatings = action.payload.totalRatings;
          state.stores[index].myRating = action.payload.myRating;
        }
      })
      .addCase(submitStoreRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearStoreMessage } = storesSlice.actions;
export default storesSlice.reducer;
