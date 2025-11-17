import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Mock users data
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', createdAt: '2024-01-16' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', createdAt: '2024-01-17' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'admin', createdAt: '2024-01-18' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'user', createdAt: '2024-01-19' },
]

let usersData = [...mockUsers]
let nextId = 6

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      queryFn: async (params) => {
        await new Promise(resolve => setTimeout(resolve, 300))
        
        const { page = 1, limit = 10, search = '', role = '' } = params || {}
        
        let filtered = [...usersData]
        
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase()
          filtered = filtered.filter(
            u => u.name.toLowerCase().includes(searchLower) ||
                 u.email.toLowerCase().includes(searchLower)
          )
        }
        
        // Role filter
        if (role) {
          filtered = filtered.filter(u => u.role === role)
        }
        
        // Pagination
        const start = (page - 1) * limit
        const end = start + limit
        const paginated = filtered.slice(start, end)
        
        return {
          data: {
            data: paginated,
            total: filtered.length,
            page,
            limit,
            totalPages: Math.ceil(filtered.length / limit),
          },
        }
      },
      providesTags: ['Users'],
    }),
    getUserById: builder.query({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 200))
        const user = usersData.find(u => u.id === parseInt(id))
        if (!user) {
          return { error: { status: 404, data: { message: 'User not found' } } }
        }
        return { data: user }
      },
      providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),
    createUser: builder.mutation({
      queryFn: async (newUser) => {
        await new Promise(resolve => setTimeout(resolve, 400))
        const user = {
          id: nextId++,
          ...newUser,
          createdAt: new Date().toISOString().split('T')[0],
        }
        usersData.push(user)
        return { data: user }
      },
      invalidatesTags: ['Users'],
    }),
    updateUser: builder.mutation({
      queryFn: async ({ id, ...updates }) => {
        await new Promise(resolve => setTimeout(resolve, 400))
        const index = usersData.findIndex(u => u.id === parseInt(id))
        if (index === -1) {
          return { error: { status: 404, data: { message: 'User not found' } } }
        }
        usersData[index] = { ...usersData[index], ...updates }
        return { data: usersData[index] }
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }, 'Users'],
    }),
    deleteUser: builder.mutation({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300))
        const index = usersData.findIndex(u => u.id === parseInt(id))
        if (index === -1) {
          return { error: { status: 404, data: { message: 'User not found' } } }
        }
        usersData.splice(index, 1)
        return { data: { id } }
      },
      invalidatesTags: ['Users'],
    }),
  }),
})

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi

