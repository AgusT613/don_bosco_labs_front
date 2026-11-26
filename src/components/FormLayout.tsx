import React from 'react'

interface FormLayoutProps {
  children: React.ReactNode
  onSubmit: (e: React.FormEvent) => void
  buttonActionLabel?: string
  title?: string
}

export const FormLayout: React.FC<FormLayoutProps> = ({
  children,
  onSubmit,
  buttonActionLabel = 'Guardar',
  title
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className='w-full max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-5'
    >
      {title && <h3 className='text-2xl font-bold text-slate-800 text-center mb-2'>{title}</h3>}
      {children}
      <button
        type='submit'
        className='mt-3 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      >
        {buttonActionLabel}
      </button>
    </form>
  )
}
