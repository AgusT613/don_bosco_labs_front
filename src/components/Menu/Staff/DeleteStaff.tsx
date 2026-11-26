import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { HeaderGoBack } from '../../HeaderGoBack'
import { Trash2 } from 'lucide-react'

export const DeleteStaff: React.FC = () => {
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState<string | null>(null)

  const API_STAFF = (import.meta.env.VITE_API_REST_URL || 'http://localhost:8080') + `/api/staff/${userId}`

  const handleDelete = async () => {
    try {
      const res = await fetch(API_STAFF, { method: 'DELETE' })
      if (res.ok) {
        setFeedback('Personal eliminado con éxito.')
        setTimeout(() => navigate('/menu/staff'), 1000)
      } else {
        setFeedback('Error al eliminar personal.')
      }
    } catch {
      setFeedback('Error de conexión.')
    }
  }

  return (
    <div className='min-h-screen bg-slate-50 flex flex-col'>
      <HeaderGoBack pageSectionLabel={`Eliminar Personal #${userId}`} fallbackPath='/menu/staff' />
      <main className='flex-1 flex items-center justify-center p-6'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center'>
          <div className='w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4'>
            <Trash2 className='w-6 h-6' />
          </div>
          <h3 className='text-xl font-bold text-slate-800'>¿Confirmás eliminar a este integrante?</h3>
          <p className='text-sm text-slate-500 mt-2'>
            Esta acción quitará al personal #{userId} de la nómina de Don Bosco Labs.
          </p>
          {feedback && <div className='my-3 p-2 bg-blue-50 text-blue-700 text-xs rounded font-semibold'>{feedback}</div>}
          <div className='flex gap-3 justify-center mt-6'>
            <button
              onClick={() => navigate('/menu/staff')}
              className='px-4 py-2 border rounded-xl text-slate-600 hover:bg-slate-50 text-sm font-semibold'
            >
              Cancelar
            </button>
            <button
              onClick={handleDelete}
              className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold shadow'
            >
              Sí, Eliminar
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
