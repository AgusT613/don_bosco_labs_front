import React, { useState } from 'react'
import { LinkLabSection } from '../LinkLabSection'
import { LabsLogo } from '../LabsLogo'
import { Menu, X, LogIn, LayoutDashboard, UserCheck, Calendar } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export const NavBar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated, user, role } = useAuth()
  const navigate = useNavigate()

  const getRolePanelPath = () => {
    if (role === 'admin') return '/panel/admin'
    if (role === 'professional') return '/panel/profesional'
    return '/panel/paciente'
  }

  return (
    <header className='bg-white/95 backdrop-blur-md fixed top-0 left-0 right-0 z-50 h-20 border-b border-slate-200/80 shadow-sm transition-all duration-200'>
      <div className='max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between'>
        {/* Logo */}
        <LabsLogo href='#home' />

        {/* Desktop Navigation */}
        <nav className='hidden md:flex items-center gap-8'>
          <ul className='flex gap-7 items-center'>
            <LinkLabSection href='#home'>Inicio</LinkLabSection>
            <LinkLabSection href='#about'>Nosotros</LinkLabSection>
            <LinkLabSection href='#timeline'>Servicios</LinkLabSection>
            <LinkLabSection href='#booking'>Turnos</LinkLabSection>
            <LinkLabSection href='#contact'>Sedes y Horarios</LinkLabSection>
          </ul>

          <div className='flex items-center gap-3 pl-4 border-l border-slate-200'>
            {isAuthenticated ? (
              <button
                onClick={() => navigate(getRolePanelPath())}
                className='flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition shadow-sm'
              >
                <LayoutDashboard className='w-4 h-4' />
                <span>Panel ({role === 'admin' ? 'Admin' : role === 'professional' ? 'Profesional' : 'Paciente'})</span>
              </button>
            ) : (
              <Link
                to='/login'
                className='flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition shadow-sm hover:shadow group'
              >
                <LogIn className='w-4 h-4 transition-transform group-hover:translate-x-0.5' />
                <span>Ingresar al Portal</span>
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className='flex md:hidden items-center gap-2'>
          <Link
            to={isAuthenticated ? getRolePanelPath() : '/login'}
            className='p-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium flex items-center gap-1.5'
          >
            <LogIn className='w-4 h-4' />
            <span className='text-xs font-semibold'>{isAuthenticated ? 'Panel' : 'Ingresar'}</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className='p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition'
            aria-label='Toggle menu'
          >
            {mobileMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className='md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xl px-6 py-6 animate-fadeIn'>
          <ul className='flex flex-col gap-4 text-base font-medium text-slate-700'>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#home' className='block py-1 hover:text-blue-600'>Inicio</a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#about' className='block py-1 hover:text-blue-600'>Nosotros</a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#timeline' className='block py-1 hover:text-blue-600'>Servicios</a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#booking' className='block py-1 hover:text-blue-600'>Solicitar Turno</a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#contact' className='block py-1 hover:text-blue-600'>Sedes y Horarios</a>
            </li>
            <li className='pt-3 border-t border-slate-200'>
              <Link
                to={isAuthenticated ? getRolePanelPath() : '/login'}
                onClick={() => setMobileMenuOpen(false)}
                className='w-full py-3 bg-blue-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2'
              >
                <LogIn className='w-5 h-5' />
                <span>{isAuthenticated ? 'Ir a mi Panel' : 'Ingresar al Portal'}</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
