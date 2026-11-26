import React from 'react'
import { Outlet } from 'react-router-dom'
import { LinkLabPage } from './LinkLabPage'
import { LabsLogo } from './LabsLogo'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export const MainMenu: React.FC = () => {
  return (
    <div className='grid grid-rows-[80px,1fr] min-h-screen bg-slate-50'>
      <header className='bg-white fixed z-50 w-full h-20 flex items-center justify-between px-8 border-b border-slate-200 shadow-sm'>
        <nav className='flex w-full justify-between items-center max-w-7xl mx-auto'>
          <LabsLogo href='/'>Menu</LabsLogo>
          <div className='flex items-center gap-4'>
            <LinkLabPage to='/menu/staff'>Gestión de Personal</LinkLabPage>
            <Link
              to='/'
              className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition'
            >
              <ArrowLeft className='w-4 h-4' />
              <span>Volver a Inicio</span>
            </Link>
          </div>
        </nav>
      </header>
      <main className='row-start-2 pt-24 px-6 max-w-7xl mx-auto w-full pb-12'>
        <Outlet />
      </main>
    </div>
  )
}
