import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import ProtectedRoute from './routes/ProtectedRoute'
import RoleGuard from './routes/RoleGuard'
import Layout from './components/layout/Layout'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Forbidden from './pages/Forbidden'
import NotFound from './pages/NotFound'

// Users
import UsersList from './features/users/UsersList'
import UserDetails from './features/users/UserDetails'
import CreateUser from './features/users/CreateUser'
import EditUser from './features/users/EditUser'

// Products
import ProductsList from './features/products/ProductsList'
import ProductDetails from './features/products/ProductDetails'
import CreateProduct from './features/products/CreateProduct'
import EditProduct from './features/products/EditProduct'

function App() {
  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Users Routes - Admin Only */}
          <Route
            path="users"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <UsersList />
              </RoleGuard>
            }
          />
          <Route
            path="users/create"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <CreateUser />
              </RoleGuard>
            }
          />
          <Route
            path="users/:id"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <UserDetails />
              </RoleGuard>
            }
          />
          <Route
            path="users/:id/edit"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <EditUser />
              </RoleGuard>
            }
          />
          
          {/* Products Routes - Admin Full Access, User Read Only */}
          <Route path="products" element={<ProductsList />} />
          <Route
            path="products/create"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <CreateProduct />
              </RoleGuard>
            }
          />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route
            path="products/:id/edit"
            element={
              <RoleGuard allowedRoles={['admin']}>
                <EditProduct />
              </RoleGuard>
            }
          />
        </Route>
        
        {/* Error Pages */}
        <Route path="403" element={<Forbidden />} />
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

