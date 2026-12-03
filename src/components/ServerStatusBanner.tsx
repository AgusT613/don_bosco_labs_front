import React from 'react'
import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react'
import { useServerStatus } from '../context/ServerStatusContext'

const ESTIMATED_WAKEUP_SECONDS = 60

export const ServerStatusBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { status, elapsedSeconds, wasWaking, retry } = useServerStatus()

  const progressPercent = Math.min(
    Math.max(Math.round((elapsedSeconds / ESTIMATED_WAKEUP_SECONDS) * 100), 8),
    95
  )

  if (status === 'ready') {
    return (
      <div
        role='status'
        aria-live='polite'
        className={`w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium ${className}`}
      >
        <CheckCircle2 className='w-4 h-4 shrink-0' />
        <span>
          {wasWaking
            ? '¡Servidor listo! Ya puedes operar con normalidad.'
            : 'Servidor conectado y listo.'}
        </span>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div
        role='alert'
        className={`w-full flex flex-col gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-slate-700 ${className}`}
      >
        <div className='flex items-start gap-2 text-red-700 font-semibold'>
          <AlertCircle className='w-4 h-4 shrink-0 mt-0.5' />
          <span>No pudimos conectar con el servidor tras {elapsedSeconds}s.</span>
        </div>
        <p className='text-slate-600 leading-relaxed'>
          El servidor gratuito está tardando más de lo habitual en iniciar o no responde en este momento.
        </p>
        <button
          type='button'
          onClick={retry}
          className='inline-flex items-center justify-center gap-1.5 self-start px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors'
        >
          <RefreshCw className='w-3.5 h-3.5' />
          <span>Reintentar conexión</span>
        </button>
      </div>
    )
  }

  if (status === 'checking') {
    return (
      <div
        role='status'
        aria-live='polite'
        className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 ${className}`}
      >
        <Loader2 className='w-4 h-4 animate-spin text-blue-600 shrink-0' />
        <span>Verificando conexión con el servidor...</span>
      </div>
    )
  }

  return (
    <div
      role='status'
      aria-live='polite'
      className={`w-full flex flex-col gap-2.5 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 shadow-sm ${className}`}
    >
      <div className='flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2 font-semibold text-blue-700'>
          <Loader2 className='w-4 h-4 animate-spin shrink-0' />
          <span>Despertando el servidor...</span>
        </div>
        <span className='tabular-nums font-medium text-slate-600'>
          {elapsedSeconds}s / ~{ESTIMATED_WAKEUP_SECONDS}s
        </span>
      </div>

      <div className='w-full h-1.5 rounded-full bg-blue-100 overflow-hidden'>
        <div
          className='h-full rounded-full bg-blue-600 transition-all duration-700 ease-out'
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className='text-slate-600 leading-relaxed'>
        Esta demo usa servidores gratuitos que se pausan cuando no hay uso. Puedes completar tus datos mientras termina de iniciar.
      </p>
    </div>
  )
}
