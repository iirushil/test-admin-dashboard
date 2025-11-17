import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const RoleGuard = ({ children, allowedRoles = [] }) => {
  const { role, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />
  }
  
  return children
}

export default RoleGuard

