import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BodyDataCell, BodyRow, HeadDataCell, HeadRow, Table, EditIcon, DeleteIcon } from '../../Table'
import { PlusCircle } from 'lucide-react'

export const Staff: React.FC = () => {
  const [userList, setUserList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const API_STAFF = (import.meta.env.VITE_API_REST_URL || 'http://localhost:8080') + '/api/staff'

  const fetchStaff = async () => {
    try {
      setLoading(true)
      const res = await fetch(API_STAFF)
      if (res.ok) {
        const data = await res.json()
        setUserList(Array.isArray(data) ? data : [])
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStaff()
  }, [])

  const createNewStaff = () => navigate('/new-staff')
  const editStaff = (userId: number) => navigate(`/update-staff/${userId}`)
  const deleteStaff = (userId: number) => navigate(`/delete-staff/${userId}`)

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='text-2xl font-bold text-slate-800'>Nómina de Personal</h2>
          <p className='text-xs text-slate-500'>Listado de integrantes del equipo de Don Bosco Labs</p>
        </div>
        <button
          onClick={createNewStaff}
          className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition'
        >
          <PlusCircle className='w-4 h-4' />
          <span>Crear Nuevo Personal</span>
        </button>
      </div>

      <Table>
        <HeadRow>
          <HeadDataCell>Nombre</HeadDataCell>
          <HeadDataCell>Apellido</HeadDataCell>
          <HeadDataCell>Email</HeadDataCell>
          <HeadDataCell>Editar</HeadDataCell>
          <HeadDataCell>Eliminar</HeadDataCell>
        </HeadRow>
        <tbody>
          {userList.map((user, index) => (
            <BodyRow key={user.user_id || index} index={index}>
              <BodyDataCell>{user.name}</BodyDataCell>
              <BodyDataCell>{user.surname}</BodyDataCell>
              <BodyDataCell>{user.email}</BodyDataCell>
              <EditIcon handleEditUser={() => editStaff(user.user_id)} />
              <DeleteIcon handleDeleteUser={() => deleteStaff(user.user_id)} />
            </BodyRow>
          ))}
        </tbody>
      </Table>
    </div>
  )
}
