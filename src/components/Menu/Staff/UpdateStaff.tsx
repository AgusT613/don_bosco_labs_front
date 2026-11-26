import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { HeaderGoBack } from '../../HeaderGoBack'
import { FormLayout } from '../../FormLayout'
import { DataLabel } from '../../DataLabel'
import { useForm } from 'react-hook-form'

export const UpdateStaff: React.FC = () => {
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const { register, handleSubmit, setValue } = useForm()
  const [feedback, setFeedback] = useState<string | null>(null)

  const API_STAFF = (import.meta.env.VITE_API_REST_URL || 'http://localhost:8080') + `/api/staff/${userId}`

  useEffect(() => {
    fetch(API_STAFF)
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setValue('name', data.name || '')
          setValue('surname', data.surname || '')
          setValue('email', data.email || '')
          setValue('dni', data.dni || '')
          setValue('address', data.address || '')
        }
      })
      .catch(console.error)
  }, [userId, setValue])

  const onSubmit = async (data: any) => {
    try {
      const res = await fetch(API_STAFF, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (res.ok) {
        setFeedback('Personal actualizado exitosamente.')
        setTimeout(() => navigate('/menu/staff'), 1000)
      } else {
        setFeedback('Error al actualizar personal.')
      }
    } catch {
      setFeedback('Error de conexión.')
    }
  }

  return (
    <div className='min-h-screen bg-slate-50 flex flex-col'>
      <HeaderGoBack pageSectionLabel={`Editar Personal #${userId}`} fallbackPath='/menu/staff' />
      <main className='flex-1 flex items-center justify-center p-6'>
        <FormLayout onSubmit={handleSubmit(onSubmit)} buttonActionLabel='Guardar Cambios' title={`Editar Personal #${userId}`}>
          {feedback && <div className='p-3 bg-blue-50 text-blue-700 text-xs rounded-lg font-semibold text-center'>{feedback}</div>}
          <DataLabel htmlFor='name' labelText='Nombre'>
            <input id='name' className='w-full p-2.5 border rounded-lg text-sm' type='text' {...register('name')} />
          </DataLabel>
          <DataLabel htmlFor='surname' labelText='Apellido'>
            <input id='surname' className='w-full p-2.5 border rounded-lg text-sm' type='text' {...register('surname')} />
          </DataLabel>
          <DataLabel htmlFor='email' labelText='Email'>
            <input id='email' className='w-full p-2.5 border rounded-lg text-sm' type='email' {...register('email')} />
          </DataLabel>
        </FormLayout>
      </main>
    </div>
  )
}
