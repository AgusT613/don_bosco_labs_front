import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { AuthProvider } from './context/AuthContext'
import { ServerStatusProvider } from './context/ServerStatusContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ServerStatusProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ServerStatusProvider>
  </React.StrictMode>
)
