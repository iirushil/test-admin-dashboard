import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  token: null,
  role: null,
  isAuthenticated: false,
}

// Load from localStorage on init
const savedAuth = localStorage.getItem('auth')
if (savedAuth) {
  try {
    const parsed = JSON.parse(savedAuth)
    initialState.user = parsed.user
    initialState.token = parsed.token
    initialState.role = parsed.role
    initialState.isAuthenticated = parsed.isAuthenticated
  } catch (e) {
    console.error('Failed to parse saved auth', e)
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token, role } = action.payload
      state.user = user
      state.token = token
      state.role = role
      state.isAuthenticated = true
      
      // Persist to localStorage
      localStorage.setItem('auth', JSON.stringify({
        user,
        token,
        role,
        isAuthenticated: true,
      }))
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.role = null
      state.isAuthenticated = false
      localStorage.removeItem('auth')
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer

