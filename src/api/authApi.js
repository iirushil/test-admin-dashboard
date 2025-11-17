import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Mock authentication API
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      queryFn: async (credentials) => {
        // Mock login - simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const { email, password } = credentials
        
        // Mock credentials
        if (email === 'admin@company.com' && password === 'admin123') {
          return {
            data: {
              user: { id: 1, email: 'admin@company.com', name: 'Admin User' },
              token: 'mock-admin-token-12345',
              role: 'admin',
            },
          }
        }
        
        if (email === 'user@company.com' && password === 'user123') {
          return {
            data: {
              user: { id: 2, email: 'user@company.com', name: 'Regular User' },
              token: 'mock-user-token-67890',
              role: 'user',
            },
          }
        }
        
        return {
          error: {
            status: 401,
            data: { message: 'Invalid credentials' },
          },
        }
      },
    }),
  }),
})

export const { useLoginMutation } = authApi

