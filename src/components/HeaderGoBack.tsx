import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface HeaderGoBackProps {
  pageSectionLabel: string
  fallbackPath?: string
}

export const HeaderGoBack: React.FC<HeaderGoBackProps> = ({
  pageSectionLabel,
  fallbackPath = '/'
}) => {
  const navigate = useNavigate()

  return (
    <header className='bg-white/80 backdrop-blur-md sticky top-0 z-40 w-full h-16 flex items-center px-6 border-b border-slate-200 shadow-sm'>
      <button
        onClick={() => navigate(fallbackPath)}
        className='flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium transition'
        title='Volver'
      >
        <ArrowLeft className='w-5 h-5' />
        <span>Volver</span>
      </button>
      <h2 className='text-lg font-bold text-slate-800 mx-auto pr-14'>
        {pageSectionLabel}
      </h2>
    </header>
  )
}
