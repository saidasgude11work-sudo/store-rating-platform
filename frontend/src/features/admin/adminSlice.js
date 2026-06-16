import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { getApiError } from '../../utils/validation';

const initialState = {
  dashboard: null,
  users: [],
  stores: [],
  selectedUser: null,
  loading: false,
  error: null,
  message: null
};

export const fetchAdminDashboard = createAsyncThunk('admin/dashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/dashboard');
    return data.data;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const fetchAdminUsers = createAsyncThunk('admin/users', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/users', { params });
    return data.users;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const fetchUserDetails = createAsyncThunk('admin/userDetails', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/admin/users/${id}`);
    return data.user;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const createAdminUser = createAsyncThunk('admin/createUser', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/admin/users', payload);
    return data.user;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const fetchAdminStores = createAsyncThunk('admin/stores', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/stores', { params });
    return data.stores;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

export const createAdminStore = createAsyncThunk('admin/createStore', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/admin/stores', payload);
    return data.store;
  } catch (error) {
    return rejectWithValue(getApiError(error));
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminMessage: (state) => {
      state.error = null;
      state.message = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(createAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.unshift(action.payload);
        state.message = 'User created successfully';
      })
      .addCase(fetchAdminStores.fulfilled, (state, action) => {
        state.loading = false;
        state.stores = action.payload;
      })
      .addCase(createAdminStore.fulfilled, (state, action) => {
        state.loading = false;
        state.stores.unshift(action.payload);
        state.message = 'Store created successfully';
      })
      .addMatcher((action) => action.type.startsWith('admin/') && action.type.endsWith('/pending'), (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addMatcher((action) => action.type.startsWith('admin/') && action.type.endsWith('/rejected'), (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearAdminMessage } = adminSlice.actions;
export default adminSlice.reducer;
