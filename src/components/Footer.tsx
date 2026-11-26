import React from 'react'
import { Clock, MapPin, Mail, Phone, Heart } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer id='contact' className='bg-slate-900 text-slate-300 pt-16 mt-20 border-t border-slate-800'>
      <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12'>
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-2'>
            <span className='font-bold text-2xl text-white tracking-tight'>
              Don Bosco <span className='text-blue-400'>Labs</span>
            </span>
          </div>
          <p className='text-slate-400 text-sm leading-relaxed'>
            Laboratorio de análisis clínicos de alta complejidad y confiabilidad diagnóstica en Buenos Aires, Argentina.
          </p>
          <div className='flex items-center gap-2 text-xs text-blue-400 bg-blue-950/60 p-2.5 rounded-lg border border-blue-900/60'>
            <span>Certificación ISO 9001 en Procesos de Análisis Clínicos</span>
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <h5 className='text-white font-semibold text-lg flex items-center gap-2'>
            <Clock className='w-5 h-5 text-blue-400' />
            Horario de Extracciones
          </h5>
          <ul className='text-sm space-y-2.5 text-slate-400'>
            <li className='flex justify-between py-1 border-b border-slate-800'>
              <span>Lunes a Viernes</span>
              <span className='font-medium text-slate-200'>07:00 a 16:30 hs</span>
            </li>
            <li className='flex justify-between py-1 border-b border-slate-800'>
              <span>Sábados</span>
              <span className='font-medium text-slate-200'>07:30 a 12:30 hs</span>
            </li>
            <li className='flex justify-between py-1'>
              <span>Domingos y Feriados</span>
              <span className='text-red-400 font-medium'>Cerrado</span>
            </li>
          </ul>
        </div>

        <div className='flex flex-col gap-3'>
          <h5 className='text-white font-semibold text-lg flex items-center gap-2'>
            <MapPin className='w-5 h-5 text-blue-400' />
            Sedes y Contacto
          </h5>
          <ul className='text-sm space-y-3 text-slate-400'>
            <li className='flex items-start gap-2.5'>
              <MapPin className='w-4 h-4 text-blue-400 mt-1 flex-shrink-0' />
              <span>Av. San Martín 1540, Quilmes / Bernal, Pcia. de Buenos Aires</span>
            </li>
            <li className='flex items-center gap-2.5'>
              <Phone className='w-4 h-4 text-blue-400 flex-shrink-0' />
              <span>(011) 4250-9800 / WhatsApp 11-2345-6789</span>
            </li>
            <li className='flex items-center gap-2.5'>
              <Mail className='w-4 h-4 text-blue-400 flex-shrink-0' />
              <a href='mailto:info@donboscolabs.com.ar' className='hover:text-blue-400 transition'>
                info@donboscolabs.com.ar
              </a>
            </li>
          </ul>
        </div>

        <div className='flex flex-col gap-3'>
          <h5 className='text-white font-semibold text-lg'>Portal Pacientes</h5>
          <p className='text-sm text-slate-400'>
            Consultá o descargá tus resultados online con tu DNI y clave.
          </p>
          <a
            href='/login'
            className='mt-2 inline-flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition shadow-sm'
          >
            Acceder al Portal
          </a>
        </div>
      </div>

      <div className='border-t border-slate-800 py-6 bg-slate-950 text-center text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 gap-2'>
        <p>© 2026 Don Bosco Labs. Todos los derechos reservados.</p>
        <p className='flex items-center gap-1'>
          Desarrollado con <Heart className='w-3.5 h-3.5 text-red-500 fill-red-500 inline' /> para la comunidad de salud.
        </p>
      </div>
    </footer>
  )
}
