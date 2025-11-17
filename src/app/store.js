import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import { usersApi } from '../api/usersApi'
import { productsApi } from '../api/productsApi'
import { authApi } from '../api/authApi'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [usersApi.reducerPath]: usersApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      usersApi.middleware,
      productsApi.middleware,
      authApi.middleware
    ),
})

