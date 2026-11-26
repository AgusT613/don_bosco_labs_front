import React from 'react'
import { Link } from 'react-router-dom'

interface LinkLabPageProps {
  children: React.ReactNode
  to: string
}

export const LinkLabPage: React.FC<LinkLabPageProps> = ({ children, to }) => {
  return (
    <Link
      to={to}
      className='px-4 py-2 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-slate-100 font-medium transition'
    >
      {children}
    </Link>
  )
}
