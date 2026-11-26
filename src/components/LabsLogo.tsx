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
        <div className='p-2 bg-blue-600 text-white rounded-xl shadow-md group-hover:bg-blue-700 transition'>
          <FlaskConical className='w-6 h-6' />
        </div>
        <div className='flex flex-col text-left'>
          <span className='font-bold text-xl text-slate-800 tracking-tight leading-tight group-hover:text-blue-600 transition'>
            Don Bosco <span className='text-blue-600'>Labs</span>
          </span>
          <span className='text-xs text-slate-500 font-medium tracking-wide'>
            Laboratorio de Análisis Clínicos {children ? `• ${children}` : ''}
          </span>
        </div>
      </a>
    </li>
  )
}
