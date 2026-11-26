import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, ContactFormData } from '../schemas/validationSchemas'
import { DataLabel } from './DataLabel'
import { Mail, CheckCircle2 } from 'lucide-react'

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = (data: ContactFormData) => {
    console.log('Mensaje de contacto:', data)
    setSubmitted(true)
    reset()
  }

  return (
    <div className='bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 md:p-8 max-w-2xl mx-auto'>
      <div className='flex items-center gap-3 mb-6 border-b border-slate-100 pb-4'>
        <div className='p-2.5 bg-blue-50 text-blue-600 rounded-xl'>
          <Mail className='w-6 h-6' />
        </div>
        <div>
          <h3 className='text-xl font-bold text-slate-800'>Consultas y Presupuestos</h3>
          <p className='text-xs text-slate-500'>Envianos tus dudas sobre coberturas, autorizaciones o preparación</p>
        </div>
      </div>

      {submitted ? (
        <div className='p-6 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-center animate-fadeIn'>
          <CheckCircle2 className='w-8 h-8 text-emerald-600 mx-auto mb-2' />
          <h4 className='font-bold text-lg'>¡Mensaje Recibido!</h4>
          <p className='text-sm text-emerald-700 mt-1'>
            Nos contactaremos a la brevedad con la información solicitada.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className='mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition'
          >
            Enviar otra consulta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          <DataLabel htmlFor='contact-name' labelText='Nombre completo' errorInfo={errors.name}>
            <input
              id='contact-name'
              type='text'
              placeholder='Carlos González'
              className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
              {...register('name')}
            />
          </DataLabel>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <DataLabel htmlFor='contact-email' labelText='Correo Electrónico' errorInfo={errors.email}>
              <input
                id='contact-email'
                type='email'
                placeholder='carlos@ejemplo.com'
                className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
                {...register('email')}
              />
            </DataLabel>

            <DataLabel htmlFor='contact-phone' labelText='Teléfono (Opcional)' errorInfo={errors.phone}>
              <input
                id='contact-phone'
                type='text'
                placeholder='011-5555-1234'
                className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
                {...register('phone')}
              />
            </DataLabel>
          </div>

          <DataLabel htmlFor='contact-message' labelText='Mensaje o Consulta' errorInfo={errors.message}>
            <textarea
              id='contact-message'
              rows={4}
              placeholder='Consultá sobre requisitos de ayuno, convenios con obras sociales, tiempos de entrega...'
              className='w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-sm'
              {...register('message')}
            />
          </DataLabel>

          <button
            type='submit'
            className='mt-2 w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl shadow-md transition duration-200'
          >
            Enviar Consulta
          </button>
        </form>
      )}
    </div>
  )
}
