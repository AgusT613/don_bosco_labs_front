import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { DataLabel } from '../../DataLabel'
import { HeaderGoBack } from '../../HeaderGoBack'
import { FormLayout } from '../../FormLayout'
import { useNavigate } from 'react-router-dom'

export const NewStaff: React.FC = () => {
  const { register, handleSubmit, reset } = useForm()
  const [feedback, setFeedback] = useState<string | null>(null)
  const navigate = useNavigate()

  const API_STAFF = (import.meta.env.VITE_API_REST_URL || 'http://localhost:8080') + '/api/staff'

  const onSubmit = async (staffData: any) => {
    try {
      const res = await fetch(API_STAFF, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(staffData)
      })
      if (res.ok) {
        setFeedback('Personal registrado correctamente.')
        reset()
        setTimeout(() => navigate('/menu/staff'), 1200)
      } else {
        setFeedback('Error al registrar personal.')
      }
    } catch {
      setFeedback('Error al conectar con la API.')
    }
  }

  return (
    <div className='min-h-screen bg-slate-50 flex flex-col'>
      <HeaderGoBack pageSectionLabel='Nuevo Integrante de Personal' fallbackPath='/menu/staff' />
      <main className='flex-1 flex items-center justify-center p-6'>
        <FormLayout onSubmit={handleSubmit(onSubmit)} buttonActionLabel='Crear Personal' title='Nuevo Personal'>
          {feedback && <div className='p-3 bg-blue-50 text-blue-700 text-xs rounded-lg font-semibold text-center'>{feedback}</div>}
          <DataLabel htmlFor='name' labelText='Nombre'>
            <input
              id='name'
              placeholder='Pablo Elías'
              className='w-full p-2.5 border rounded-lg text-sm'
              type='text'
              required
              {...register('name')}
            />
          </DataLabel>
          <DataLabel htmlFor='surname' labelText='Apellido'>
            <input
              id='surname'
              placeholder='Fernández'
              className='w-full p-2.5 border rounded-lg text-sm'
              type='text'
              required
              {...register('surname')}
            />
          </DataLabel>
          <DataLabel htmlFor='email' labelText='Correo Electrónico'>
            <input
              id='email'
              placeholder='pablo@donboscolabs.com.ar'
              className='w-full p-2.5 border rounded-lg text-sm'
              type='email'
              required
              {...register('email')}
            />
          </DataLabel>
          <DataLabel htmlFor='password' labelText='Contraseña'>
            <input
              id='password'
              placeholder='••••••'
              className='w-full p-2.5 border rounded-lg text-sm'
              type='password'
              required
              {...register('password')}
            />
          </DataLabel>
        </FormLayout>
      </main>
    </div>
  )
}
