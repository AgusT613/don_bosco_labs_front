import React from 'react'
import { FlaskConical } from 'lucide-react'

interface LabsLogoProps {
  children?: React.ReactNode
  href?: string
}

export const LabsLogo: React.FC<LabsLogoProps> = ({ children, href = '#home' }) => {
  return (
    <li className='list-none'>
      <a
        href={href}
        className='flex items-center gap-2 group transition-all duration-200'
      >
        <div className='p-1.5 sm:p-2 bg-blue-600 text-white rounded-xl shadow-md group-hover:bg-blue-700 transition flex-shrink-0'>
          <FlaskConical className='w-5 h-5 sm:w-6 sm:h-6' />
        </div>
        <div className='flex flex-col text-left'>
          <span className='font-bold text-lg sm:text-xl text-slate-800 tracking-tight leading-tight group-hover:text-blue-600 transition'>
            Don Bosco <span className='text-blue-600'>Labs</span>
          </span>
          <span className='text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide truncate max-w-[170px] xs:max-w-none'>
            Laboratorio de Análisis Clínicos {children ? `• ${children}` : ''}
          </span>
        </div>
      </a>
    </li>
  )
}
