import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { UserRole } from '../../types'

interface RoleRouteProps {
  children: React.ReactElement
  allowedRoles?: UserRole[]
}

export const ProtectedRoleRoute: React.FC<RoleRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, role, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-slate-50'>
        <div className='text-slate-600 font-semibold text-sm animate-pulse'>
          Verificando sesión...
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to='/login' replace />
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    // Redirige al panel correspondiente si intenta acceder a otro rol
    if (role === 'admin') return <Navigate to='/panel/admin' replace />
    if (role === 'professional') return <Navigate to='/panel/profesional' replace />
    return <Navigate to='/panel/paciente' replace />
  }

  return children
}
