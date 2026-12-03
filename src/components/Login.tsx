import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, LoginFormData } from '../schemas/validationSchemas'
import { DataLabel } from './DataLabel'
import { HeaderGoBack } from './HeaderGoBack'
import { useAuth } from '../context/AuthContext'
import { useServerStatus } from '../context/ServerStatusContext'
import { ServerUnavailableError } from '../services/api'
import { ServerStatusBanner } from './ServerStatusBanner'
import { useNavigate } from 'react-router-dom'
import { LogIn, ShieldAlert, User, Shield, Stethoscope, Lock } from 'lucide-react'
import { UserRole } from '../types'

export const Login: React.FC = () => {
  const { login, loginAsDemo, isLoading } = useAuth()
  const { status, reportServerUnavailable } = useServerStatus()
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const isWaitingForServer = status === 'checking' || status === 'waking'

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const handleRoleRedirect = (role: UserRole) => {
    if (role === 'admin') navigate('/panel/admin')
    else if (role === 'professional') navigate('/panel/profesional')
    else navigate('/panel/paciente')
  }

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage(null)
    try {
      await login(data.email, data.password)
      const savedUser = localStorage.getItem('don_bosco_user')
      if (savedUser) {
        const u = JSON.parse(savedUser)
        handleRoleRedirect(u.role)
      } else {
        navigate('/panel/paciente')
      }
    } catch (err: any) {
      if (err instanceof ServerUnavailableError) {
        reportServerUnavailable()
      }
      setErrorMessage(err.message || 'Email o contraseña inválidos.')
    }
  }

  const handleQuickDemo = async (role: UserRole) => {
    setErrorMessage(null)
    try {
      await loginAsDemo(role)
      handleRoleRedirect(role)
    } catch (err: any) {
      if (err instanceof ServerUnavailableError) {
        reportServerUnavailable()
      }
      setErrorMessage(
        err instanceof ServerUnavailableError
          ? err.message
          : 'Error al ingresar con la cuenta de demostración.'
      )
    }
  }

  return (
    <div className='min-h-screen bg-slate-50 flex flex-col justify-between'>
      <HeaderGoBack pageSectionLabel='Portal de Acceso' fallbackPath='/' />

      <main className='flex-1 flex items-center justify-center p-3 sm:p-6'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200/80 p-5 sm:p-8 animate-fadeIn'>
          <div className='text-center mb-5'>
            <div className='inline-flex p-2.5 bg-blue-50 text-blue-600 rounded-xl mb-2.5'>
              <LogIn className='w-6 h-6' />
            </div>
            <h2 className='text-xl sm:text-2xl font-bold text-slate-800 tracking-tight'>Ingresar al Sistema</h2>
            <p className='text-xs sm:text-sm text-slate-500 mt-1'>
              Acceso seguro para Administradores, Profesionales y Pacientes
            </p>
          </div>

          <ServerStatusBanner className='mb-5' />

          {/* Accesos rápidos de Demostración */}
          <div className='mb-5 p-3.5 bg-slate-100/90 rounded-xl border border-slate-200'>
            <span className='block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 text-center'>
              ⚡ Acceso rápido por Rol (Demostración)
            </span>
            <div className='grid grid-cols-3 gap-2'>
              <button
                type='button'
                onClick={() => handleQuickDemo('admin')}
                disabled={isLoading || isWaitingForServer}
                className='flex flex-col items-center p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition text-[11px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
              >
                <Shield className='w-4 h-4 text-purple-600 mb-1' />
                <span>Admin</span>
              </button>
              <button
                type='button'
                onClick={() => handleQuickDemo('professional')}
                disabled={isLoading || isWaitingForServer}
                className='flex flex-col items-center p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition text-[11px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
              >
                <Stethoscope className='w-4 h-4 text-emerald-600 mb-1' />
                <span>Bioquímico</span>
              </button>
              <button
                type='button'
                onClick={() => handleQuickDemo('patient')}
                disabled={isLoading || isWaitingForServer}
                className='flex flex-col items-center p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition text-[11px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
              >
                <User className='w-4 h-4 text-blue-600 mb-1' />
                <span>Paciente</span>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className='mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2 text-xs sm:text-sm animate-fadeIn'>
              <ShieldAlert className='w-4 h-4 flex-shrink-0' />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-3.5'>
            <DataLabel htmlFor='email' labelText='Correo Electrónico' errorInfo={errors.email}>
              <input
                id='email'
                type='email'
                placeholder='tu_email@donboscolabs.com.ar'
                className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
                {...register('email')}
              />
            </DataLabel>

            <DataLabel htmlFor='password' labelText='Contraseña' errorInfo={errors.password}>
              <input
                id='password'
                type='password'
                placeholder='••••••••'
                className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
                {...register('password')}
              />
            </DataLabel>

            <button
              type='submit'
              disabled={isLoading || isWaitingForServer}
              className='mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl shadow-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm'
            >
              <Lock className='w-4 h-4' />
              <span>
                {isWaitingForServer
                  ? 'Esperando servidor...'
                  : isLoading
                    ? 'Iniciando sesión...'
                    : 'Ingresar al Portal'}
              </span>
            </button>
          </form>

          <div className='mt-5 pt-4 border-t border-slate-100 text-center'>
            <p className='text-[11px] text-slate-500'>
              ¿Sos paciente y no tenés clave? Tu usuario se genera automáticamente al solicitar tu primer turno en el laboratorio.
            </p>
          </div>
        </div>
      </main>

      <footer className='py-4 text-center text-xs text-slate-400'>
        Don Bosco Labs • Sistema Integral de Laboratorio Clínico
      </footer>
    </div>
  )
}
