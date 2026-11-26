import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from './App'
import { Login } from './components/Login'
import { AdminPanel } from './components/Panel/AdminPanel'
import { ProfessionalPanel } from './components/Panel/ProfessionalPanel'
import { PatientPanel } from './components/Panel/PatientPanel'
import { ProtectedRoleRoute } from './components/Panel/RolePanelRedirect'
import { MainMenu } from './components/MainMenu'
import { Staff } from './components/Menu/Staff/Staff'
import { NewStaff } from './components/Menu/Staff/NewStaff'
import { UpdateStaff } from './components/Menu/Staff/UpdateStaff'
import { DeleteStaff } from './components/Menu/Staff/DeleteStaff'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/panel/admin',
    element: (
      <ProtectedRoleRoute allowedRoles={['admin']}>
        <AdminPanel />
      </ProtectedRoleRoute>
    )
  },
  {
    path: '/panel/profesional',
    element: (
      <ProtectedRoleRoute allowedRoles={['admin', 'professional']}>
        <ProfessionalPanel />
      </ProtectedRoleRoute>
    )
  },
  {
    path: '/panel/paciente',
    element: (
      <ProtectedRoleRoute allowedRoles={['admin', 'patient']}>
        <PatientPanel />
      </ProtectedRoleRoute>
    )
  },
  {
    path: '/panel',
    element: (
      <ProtectedRoleRoute>
        <Navigate to='/panel/paciente' replace />
      </ProtectedRoleRoute>
    )
  },
  {
    path: '/menu',
    element: <MainMenu />,
    children: [
      {
        path: 'staff',
        element: <Staff />
      }
    ]
  },
  {
    path: 'new-staff',
    element: <NewStaff />
  },
  {
    path: 'update-staff/:userId',
    element: <UpdateStaff />
  },
  {
    path: 'delete-staff/:userId',
    element: <DeleteStaff />
  },
  {
    path: '*',
    element: <Navigate to='/' replace />
  }
])
