import { configureStore } from '@reduxjs/toolkit';
import adminReducer from '../features/admin/adminSlice';
import authReducer from '../features/auth/authSlice';
import ownerReducer from '../features/owner/ownerSlice';
import storesReducer from '../features/stores/storesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    stores: storesReducer,
    owner: ownerReducer
  }
});
