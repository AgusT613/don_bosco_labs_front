import React, { createContext, useContext, useState } from 'react'
import { User, UserRole } from '../types'
import { api } from '../services/api'
import { useServerStatus } from './ServerStatusContext'

interface AuthContextType {
  user: User | null
  token: string | null
  role: UserRole | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  loginAsDemo: (demoRole: UserRole) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const TOKEN_KEY = 'don_bosco_token'
const USER_KEY = 'don_bosco_user'

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(USER_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem(TOKEN_KEY)
  })
  const [isLoading, setIsLoading] = useState(false)
  const { retry: recheckServerStatus } = useServerStatus()

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await api.login({ email, password })
      setToken(response.token)
      setUser(response.user)
      localStorage.setItem(TOKEN_KEY, response.token)
      localStorage.setItem(USER_KEY, JSON.stringify(response.user))
    } finally {
      setIsLoading(false)
    }
  }

  const loginAsDemo = async (demoRole: UserRole) => {
    const demoAccounts: Record<UserRole, { email: string; pass: string }> = {
      admin: { email: 'admin@donboscolabs.com.ar', pass: 'admin123' },
      professional: { email: 'bioquimica@donboscolabs.com.ar', pass: 'bio123' },
      patient: { email: 'paciente@donboscolabs.com.ar', pass: 'paciente123' }
    }
    const acc = demoAccounts[demoRole]
    await login(acc.email, acc.pass)
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    recheckServerStatus()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role: user?.role || null,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        loginAsDemo,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider')
  }
  return context
}
