import React from 'react'
import { Award, CheckCircle2, HeartHandshake, Microscope } from 'lucide-react'

export const About: React.FC = () => {
  return (
    <section id='about' className='py-6 sm:py-8 scroll-mt-20 sm:scroll-mt-24'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
        <div className='lg:col-span-7 flex flex-col gap-4 sm:gap-6'>
          <div className='inline-flex items-center gap-2 text-blue-600 font-semibold text-xs sm:text-sm'>
            <Microscope className='w-4 h-4' />
            <span>Compromiso con la Excelencia Bioquímica</span>
          </div>

          <h2 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight'>
            Atención personalizada, rigor científico y tecnología de avanzada
          </h2>

          <p className='text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed'>
            En <strong>Don Bosco Labs</strong> nos especializamos en análisis clínicos generales, endocrinología, microbiología, inmunología y biología molecular. Nuestro equipo de bioquímicos, médicos y técnicos altamente calificados garantizan precisión en cada determinación.
          </p>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-2'>
            <div className='flex items-start gap-3 p-3.5 sm:p-4 bg-slate-50 border border-slate-200/80 rounded-xl'>
              <CheckCircle2 className='w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5' />
              <div>
                <h4 className='font-semibold text-slate-800 text-sm'>Resultados Online en el Día</h4>
                <p className='text-xs text-slate-500 mt-0.5'>Descarga segura desde cualquier dispositivo con tu DNI.</p>
              </div>
            </div>

            <div className='flex items-start gap-3 p-3.5 sm:p-4 bg-slate-50 border border-slate-200/80 rounded-xl'>
              <HeartHandshake className='w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5' />
              <div>
                <h4 className='font-semibold text-slate-800 text-sm'>Convenios con Obras Sociales</h4>
                <p className='text-xs text-slate-500 mt-0.5'>Atendemos OSDE, Swiss Medical, Galeno, PAMI y más.</p>
              </div>
            </div>
          </div>
        </div>

        <div className='lg:col-span-5 flex justify-center mt-4 lg:mt-0'>
          <div className='relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-blue-600 to-slate-900 p-1 shadow-2xl flex items-center justify-center'>
            <div className='w-full h-full bg-white rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center'>
              <Award className='w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mb-2' />
              <span className='text-5xl sm:text-6xl font-extrabold text-slate-800 tracking-tighter'>
                +25
              </span>
              <span className='text-base sm:text-lg font-bold text-blue-600 mt-1'>Años de Experiencia</span>
              <p className='text-xs text-slate-500 mt-2 px-2 sm:px-4 leading-relaxed'>
                Cuidando la salud de familias y empresas de la región sur de Buenos Aires.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
