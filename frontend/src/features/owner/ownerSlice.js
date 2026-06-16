import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { getApiError } from '../../utils/validation';

const initialState = {
  data: { stores: [], ratings: [] },
  loading: false,
  error: null
};

export const fetchOwnerDashboard = createAsyncThunk('owner/dashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/owner/dashboard');
    return data.data;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

const ownerSlice = createSlice({
  name: 'owner',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchOwnerDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOwnerDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchOwnerDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default ownerSlice.reducer;
