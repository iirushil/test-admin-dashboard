import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Mock products data
const mockProducts = [
  { id: 1, name: 'Laptop', description: 'High-performance laptop', price: 999.99, category: 'Electronics', stock: 50, createdAt: '2024-01-15' },
  { id: 2, name: 'Smartphone', description: 'Latest model smartphone', price: 699.99, category: 'Electronics', stock: 100, createdAt: '2024-01-16' },
  { id: 3, name: 'Desk Chair', description: 'Ergonomic office chair', price: 299.99, category: 'Furniture', stock: 30, createdAt: '2024-01-17' },
  { id: 4, name: 'Coffee Maker', description: 'Automatic coffee maker', price: 149.99, category: 'Appliances', stock: 75, createdAt: '2024-01-18' },
  { id: 5, name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 29.99, category: 'Electronics', stock: 200, createdAt: '2024-01-19' },
]

let productsData = [...mockProducts]
let nextId = 6

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: async (params) => {
        await new Promise(resolve => setTimeout(resolve, 300))
        
        const { page = 1, limit = 10, search = '', category = '', minPrice = '', maxPrice = '' } = params || {}
        
        let filtered = [...productsData]
        
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase()
          filtered = filtered.filter(
            p => p.name.toLowerCase().includes(searchLower) ||
                 p.description.toLowerCase().includes(searchLower)
          )
        }
        
        // Category filter
        if (category) {
          filtered = filtered.filter(p => p.category === category)
        }
        
        // Price range filter
        if (minPrice) {
          filtered = filtered.filter(p => p.price >= parseFloat(minPrice))
        }
        if (maxPrice) {
          filtered = filtered.filter(p => p.price <= parseFloat(maxPrice))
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
      providesTags: ['Products'],
    }),
    getProductById: builder.query({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 200))
        const product = productsData.find(p => p.id === parseInt(id))
        if (!product) {
          return { error: { status: 404, data: { message: 'Product not found' } } }
        }
        return { data: product }
      },
      providesTags: (result, error, id) => [{ type: 'Products', id }],
    }),
    createProduct: builder.mutation({
      queryFn: async (newProduct) => {
        await new Promise(resolve => setTimeout(resolve, 400))
        const product = {
          id: nextId++,
          ...newProduct,
          price: parseFloat(newProduct.price),
          stock: parseInt(newProduct.stock),
          createdAt: new Date().toISOString().split('T')[0],
        }
        productsData.push(product)
        return { data: product }
      },
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation({
      queryFn: async ({ id, ...updates }) => {
        await new Promise(resolve => setTimeout(resolve, 400))
        const index = productsData.findIndex(p => p.id === parseInt(id))
        if (index === -1) {
          return { error: { status: 404, data: { message: 'Product not found' } } }
        }
        productsData[index] = {
          ...productsData[index],
          ...updates,
          price: parseFloat(updates.price || productsData[index].price),
          stock: parseInt(updates.stock || productsData[index].stock),
        }
        return { data: productsData[index] }
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }, 'Products'],
    }),
    deleteProduct: builder.mutation({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300))
        const index = productsData.findIndex(p => p.id === parseInt(id))
        if (index === -1) {
          return { error: { status: 404, data: { message: 'Product not found' } } }
        }
        productsData.splice(index, 1)
        return { data: { id } }
      },
      invalidatesTags: ['Products'],
    }),
  }),
})

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi

