import React from 'react'
import { Pencil, Trash2 } from 'lucide-react'

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className='w-full overflow-x-auto shadow-md rounded-xl border border-slate-200 bg-white'>
    <table className='w-full min-w-[600px] text-left text-xs sm:text-sm text-slate-600'>
      {children}
    </table>
  </div>
)

export const HeadRow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <thead className='bg-slate-100 text-[11px] sm:text-xs uppercase text-slate-700 font-bold border-b border-slate-200'>
    <tr>{children}</tr>
  </thead>
)

export const HeadDataCell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <th scope='col' className='px-4 sm:px-6 py-3 sm:py-3.5'>
    {children}
  </th>
)

export const BodyRow: React.FC<{ children: React.ReactNode; index?: number }> = ({ children, index = 0 }) => (
  <tr className={`border-b border-slate-100 hover:bg-slate-50 transition ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
    {children}
  </tr>
)

export const BodyDataCell: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <td className={`px-4 sm:px-6 py-3 sm:py-4 font-medium text-slate-800 ${className}`}>
    {children}
  </td>
)

export const EditIcon: React.FC<{ handleEditUser: () => void }> = ({ handleEditUser }) => (
  <td className='px-4 sm:px-6 py-3 sm:py-4'>
    <button
      onClick={handleEditUser}
      className='p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition'
      title='Editar'
    >
      <Pencil className='w-4 h-4' />
    </button>
  </td>
)

export const DeleteIcon: React.FC<{ handleDeleteUser: () => void }> = ({ handleDeleteUser }) => (
  <td className='px-4 sm:px-6 py-3 sm:py-4'>
    <button
      onClick={handleDeleteUser}
      className='p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition'
      title='Eliminar'
    >
      <Trash2 className='w-4 h-4' />
    </button>
  </td>
)
