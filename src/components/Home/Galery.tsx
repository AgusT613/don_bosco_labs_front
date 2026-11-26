import React from 'react'
import galleryImage1 from '../../assets/gallery/medium-shot-man-getting-vaccine.jpg'
import galleryImage2 from '../../assets/gallery/female-doctor-with-presenting-hand-gesture.jpg'

export const Galery: React.FC = () => {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 gap-6 my-6'>
      <div className='overflow-hidden rounded-2xl shadow-lg border border-slate-200 group relative'>
        <img
          src={galleryImage1}
          alt='Extracción de sangre y vacunación en Don Bosco Labs'
          className='object-cover w-full h-72 md:h-80 group-hover:scale-105 transition-transform duration-300'
        />
        <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 to-transparent p-6'>
          <h4 className='text-white font-bold text-lg'>Espacios Seguros y Bioseguridad</h4>
          <p className='text-slate-300 text-xs mt-1'>Material descartable estéril de un solo uso.</p>
        </div>
      </div>

      <div className='overflow-hidden rounded-2xl shadow-lg border border-slate-200 group relative'>
        <img
          src={galleryImage2}
          alt='Equipo profesional de Don Bosco Labs'
          className='object-cover w-full h-72 md:h-80 group-hover:scale-105 transition-transform duration-300'
        />
        <div className='absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 to-transparent p-6'>
          <h4 className='text-white font-bold text-lg'>Orientación y Asesoramiento Bioquímico</h4>
          <p className='text-slate-300 text-xs mt-1'>Te explicamos la preparación necesaria para cada estudio.</p>
        </div>
      </div>
    </section>
  )
}
