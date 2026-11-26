import React, { useState } from 'react'
import { LinkLabSection } from '../LinkLabSection'
import { LabsLogo } from '../LabsLogo'
import { Menu, X, LogIn, LayoutDashboard } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export const NavBar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated, role } = useAuth()
  const navigate = useNavigate()

  const getRolePanelPath = () => {
    if (role === 'admin') return '/panel/admin'
    if (role === 'professional') return '/panel/profesional'
    return '/panel/paciente'
  }

  return (
    <>
      <header className='bg-white fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 border-b border-slate-200 shadow-sm'>
        <div className='max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between'>
          {/* Logo */}
          <LabsLogo href='#home' />

          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center gap-6 lg:gap-8'>
            <ul className='flex gap-5 lg:gap-7 items-center text-sm lg:text-base'>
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
                  className='flex items-center gap-2 px-3.5 py-2 lg:px-4 lg:py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-xs lg:text-sm transition shadow-sm'
                >
                  <LayoutDashboard className='w-4 h-4' />
                  <span>Panel ({role === 'admin' ? 'Admin' : role === 'professional' ? 'Profesional' : 'Paciente'})</span>
                </button>
              ) : (
                <Link
                  to='/login'
                  className='flex items-center gap-2 px-3.5 py-2 lg:px-4 lg:py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-xs lg:text-sm transition shadow-sm hover:shadow group'
                >
                  <LogIn className='w-4 h-4 transition-transform group-hover:translate-x-0.5' />
                  <span>Ingresar al Portal</span>
                </Link>
              )}
            </div>
          </nav>

          {/* Mobile menu trigger */}
          <div className='flex md:hidden items-center gap-2'>
            <Link
              to={isAuthenticated ? getRolePanelPath() : '/login'}
              className='px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold flex items-center gap-1.5 border border-blue-200'
            >
              <LogIn className='w-3.5 h-3.5' />
              <span>{isAuthenticated ? 'Panel' : 'Ingresar'}</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='p-2 text-slate-800 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition'
              aria-label='Toggle menu'
            >
              {mobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer con fondo 100% opaco y alto contraste */}
      {mobileMenuOpen && (
        <div className='md:hidden fixed top-16 sm:top-20 left-0 right-0 bg-white border-b-2 border-slate-200 shadow-2xl z-50 p-5 animate-fadeIn'>
          <ul className='flex flex-col gap-2.5 text-base font-semibold text-slate-800 bg-white'>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#home' className='block px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 border border-slate-200/80 transition'>
                Inicio
              </a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#about' className='block px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 border border-slate-200/80 transition'>
                Nosotros
              </a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#timeline' className='block px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 border border-slate-200/80 transition'>
                Servicios
              </a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#booking' className='block px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 border border-slate-200/80 transition'>
                Solicitar Turno
              </a>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <a href='#contact' className='block px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-900 hover:text-blue-600 border border-slate-200/80 transition'>
                Sedes y Horarios
              </a>
            </li>
            <li className='pt-2 border-t border-slate-200'>
              <Link
                to={isAuthenticated ? getRolePanelPath() : '/login'}
                onClick={() => setMobileMenuOpen(false)}
                className='w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition'
              >
                <LogIn className='w-4 h-4' />
                <span>{isAuthenticated ? 'Ir a mi Panel' : 'Ingresar al Portal'}</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  )
}
