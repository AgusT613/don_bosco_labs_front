import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { appointmentSchema, AppointmentFormData } from '../schemas/validationSchemas'
import { DataLabel } from './DataLabel'
import { api, ServerUnavailableError } from '../services/api'
import { useServerStatus } from '../context/ServerStatusContext'
import { ServerStatusBanner } from './ServerStatusBanner'
import { CalendarCheck2, CheckCircle2, AlertCircle } from 'lucide-react'

export const AppointmentForm: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const { status, reportServerUnavailable } = useServerStatus()
  const isWaitingForServer = status === 'checking' || status === 'waking'

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema) as any,
    defaultValues: {
      time: '08:00',
      fastingHours: 8,
      analysisType: 'Hemograma Completo'
    }
  })

  const onSubmit = async (data: AppointmentFormData) => {
    setSubmitting(true)
    setApiError(null)
    try {
      await api.createAppointment({
        patient_name: data.fullName,
        patient_email: data.email,
        patient_phone: data.telephone,
        patient_dni: data.dni,
        date: data.date,
        time: data.time,
        analysis_type: data.analysisType,
        fasting_hours: Number(data.fastingHours),
        observations: data.description
      })
      setIsSuccess(true)
      reset()
    } catch (err: any) {
      if (err instanceof ServerUnavailableError) {
        reportServerUnavailable()
      }
      setApiError(err.message || 'No se pudo registrar el turno. Verificá los datos.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 md:p-8 max-w-2xl mx-auto'>
      <div className='flex items-center gap-3 mb-6 border-b border-slate-100 pb-4'>
        <div className='p-2.5 bg-blue-50 text-blue-600 rounded-xl'>
          <CalendarCheck2 className='w-6 h-6' />
        </div>
        <div>
          <h3 className='text-xl font-bold text-slate-800'>Solicitud de Turno Online</h3>
          <p className='text-xs text-slate-500'>Completá tus datos para programar tu análisis clínico</p>
        </div>
      </div>

      <ServerStatusBanner className='mb-6' />

      {isSuccess && (
        <div className='mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-start gap-3 animate-fadeIn'>
          <CheckCircle2 className='w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5' />
          <div>
            <h4 className='font-semibold text-sm'>¡Turno Solicitado con Éxito!</h4>
            <p className='text-xs text-emerald-700 mt-0.5'>
              Registramos tu solicitud. Te enviamos la constancia e indicaciones de ayuno por email y te contactaremos por WhatsApp.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className='mt-2 text-xs font-semibold text-emerald-800 underline hover:text-emerald-950'
            >
              Solicitar otro turno
            </button>
          </div>
        </div>
      )}

      {apiError && (
        <div className='mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-3 animate-fadeIn'>
          <AlertCircle className='w-5 h-5 text-red-600 flex-shrink-0' />
          <p className='text-sm'>{apiError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <DataLabel htmlFor='fullName' labelText='Nombre y Apellido' errorInfo={errors.fullName}>
          <input
            id='fullName'
            type='text'
            placeholder='Ej: Mariana Benítez'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('fullName')}
          />
        </DataLabel>

        <DataLabel htmlFor='dni' labelText='DNI (Sin puntos)' errorInfo={errors.dni}>
          <input
            id='dni'
            type='text'
            placeholder='Ej: 38123456'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('dni')}
          />
        </DataLabel>

        <DataLabel htmlFor='email' labelText='Correo Electrónico' errorInfo={errors.email}>
          <input
            id='email'
            type='email'
            placeholder='mariana@ejemplo.com.ar'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('email')}
          />
        </DataLabel>

        <DataLabel htmlFor='telephone' labelText='Teléfono / WhatsApp' errorInfo={errors.telephone}>
          <input
            id='telephone'
            type='text'
            placeholder='011-4567-8901'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('telephone')}
          />
        </DataLabel>

        <DataLabel htmlFor='analysisType' labelText='Estudio a Realizar' errorInfo={errors.analysisType}>
          <select
            id='analysisType'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm bg-white'
            {...register('analysisType')}
          >
            <option value='Hemograma Completo'>Hemograma Completo</option>
            <option value='Perfil Lipídico (Colesterol y Triglicéridos)'>Perfil Lipídico (Colesterol y Triglicéridos)</option>
            <option value='Glucemia en Ayunas'>Glucemia en Ayunas</option>
            <option value='Hepatograma y Función Renal'>Hepatograma y Función Renal</option>
            <option value='Orina Completa y Urocultivo'>Orina Completa y Urocultivo</option>
            <option value='Dosaje Hormonal y Tiroideo'>Dosaje Hormonal y Tiroideo (TSH, T4)</option>
            <option value='Panel de Alergias e Inmunología'>Panel de Alergias e Inmunología</option>
          </select>
        </DataLabel>

        <DataLabel htmlFor='fastingHours' labelText='Horas de Ayuno Indicadas' errorInfo={errors.fastingHours}>
          <select
            id='fastingHours'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm bg-white'
            {...register('fastingHours')}
          >
            <option value='0'>Sin ayuno requerido</option>
            <option value='8'>8 horas de ayuno (estándar)</option>
            <option value='12'>12 horas de ayuno (lípidos / glucemia)</option>
            <option value='14'>14 horas de ayuno (especial)</option>
          </select>
        </DataLabel>

        <DataLabel htmlFor='date' labelText='Fecha deseada' errorInfo={errors.date}>
          <input
            id='date'
            type='date'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('date')}
          />
        </DataLabel>

        <DataLabel htmlFor='time' labelText='Horario preferido' errorInfo={errors.time}>
          <select
            id='time'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm bg-white'
            {...register('time')}
          >
            <option value='07:00'>07:00 AM</option>
            <option value='07:30'>07:30 AM</option>
            <option value='08:00'>08:00 AM</option>
            <option value='08:30'>08:30 AM</option>
            <option value='09:00'>09:00 AM</option>
            <option value='09:30'>09:30 AM</option>
            <option value='10:00'>10:00 AM</option>
          </select>
        </DataLabel>

        <DataLabel htmlFor='description' labelText='Observaciones / Obra Social' className='md:col-span-2' errorInfo={errors.description}>
          <textarea
            id='description'
            rows={3}
            placeholder='Detallá tu Obra Social o Prepaga, Nro. de Afiliado o indicaciones del médico solicitante...'
            className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
            {...register('description')}
          />
        </DataLabel>

        <div className='md:col-span-2 pt-2'>
          <button
            type='submit'
            disabled={submitting || isWaitingForServer}
            className='w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl shadow-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-base'
          >
            {isWaitingForServer
              ? 'Esperando servidor...'
              : submitting
                ? 'Procesando solicitud...'
                : 'Confirmar Solicitud de Turno'}
          </button>
        </div>
      </form>
    </div>
  )
}
