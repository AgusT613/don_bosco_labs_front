import React, { useState } from 'react'
import { AppointmentForm } from '../AppointmentForm'
import { ContactForm } from '../ContactForm'
import { CalendarCheck, MessageSquareText } from 'lucide-react'

export const Booking: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointment' | 'contact'>('appointment')

  return (
    <section id='booking' className='py-8 sm:py-12 scroll-mt-20 sm:scroll-mt-24'>
      <div className='text-center max-w-xl mx-auto mb-6 sm:mb-8 px-2'>
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight'>
          Atención y Gestión de Turnos
        </h2>
        <p className='text-slate-600 text-xs sm:text-sm md:text-base mt-2'>
          Reservá tu fecha u horario preferido o envianos tu orden médica para cotización
        </p>

        {/* Botones de alternancia responsivos */}
        <div className='inline-flex w-full sm:w-auto p-1 sm:p-1.5 bg-slate-200/80 rounded-xl mt-4 sm:mt-6 border border-slate-300/60 shadow-inner'>
          <button
            onClick={() => setActiveTab('appointment')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === 'appointment'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarCheck className='w-4 h-4' />
            <span>Solicitar Turno</span>
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === 'contact'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquareText className='w-4 h-4' />
            <span>Consultas</span>
          </button>
        </div>
      </div>

      <div className='w-full'>
        {activeTab === 'appointment' ? <AppointmentForm /> : <ContactForm />}
      </div>
    </section>
  )
}
