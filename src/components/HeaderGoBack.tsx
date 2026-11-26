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
    <header className='bg-white sticky top-0 z-40 w-full h-14 sm:h-16 flex items-center justify-between px-3 sm:px-6 border-b border-slate-200 shadow-sm'>
      <button
        onClick={() => navigate(fallbackPath)}
        className='flex items-center gap-1.5 text-slate-700 hover:text-blue-600 font-semibold text-xs sm:text-sm transition py-1.5 px-2.5 rounded-lg hover:bg-slate-100 flex-shrink-0'
        title='Volver'
      >
        <ArrowLeft className='w-4 h-4' />
        <span>Volver</span>
      </button>

      <h2 className='text-xs sm:text-sm md:text-base font-bold text-slate-800 text-center truncate max-w-[200px] sm:max-w-md'>
        {pageSectionLabel}
      </h2>

      <div className='w-16 flex-shrink-0' />
    </header>
  )
}
