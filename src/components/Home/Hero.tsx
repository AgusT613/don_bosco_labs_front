import React, { useEffect, useState } from 'react'
import heroImage1 from '../../assets/slider/portrait-successful-mid-adult-doctor-with-crossed-arms.jpg'
import heroImage2 from '../../assets/slider/young-asian-female-dentist-white-coat-posing-clinic-equipment.jpg'
import heroImage3 from '../../assets/slider/doctor-s-hand-holding-stethoscope-closeup.jpg'
import { CalendarCheck, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const heroImages = [
  {
    src: heroImage1,
    alt: 'Bioquímico y Médicos Don Bosco Labs',
    position: 'object-top'
  },
  {
    src: heroImage2,
    alt: 'Laboratorio de alta complejidad y equipamiento clínico',
    position: 'object-center'
  },
  {
    src: heroImage3,
    alt: 'Diagnóstico clínico preciso y atención médica',
    position: 'object-center'
  }
]

export const Hero: React.FC = () => {
  const words = ['Precisión', 'Atención', 'Salud', 'Confianza']
  const [index, setIndex] = useState(0)
  const [fade, setFade] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setFade(true)
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length)
        setFade(false)
      }, 250)
    }, 2800)

    return () => clearInterval(wordInterval)
  }, [words.length])

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length)
    }, 4500)

    return () => clearInterval(slideInterval)
  }, [])

  return (
    <section className='relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-950 mt-2 sm:mt-4'>
      <div className='relative min-h-[520px] sm:min-h-[580px] md:h-[620px]'>
        {/* Contenedor de imágenes de fondo */}
        <div className='absolute inset-0 overflow-hidden bg-slate-950'>
          {heroImages.map((image, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlide ? 'opacity-40 z-0' : 'opacity-0 -z-10 pointer-events-none'
              }`}
            >
              <img
                className={`w-full h-full object-cover ${image.position}`}
                src={image.src}
                alt={image.alt}
              />
            </div>
          ))}
        </div>

        {/* Gradiente oscuro sobre la imagen */}
        <div className='absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10 pointer-events-none' />

        {/* Contenido Hero principal */}
        <div className='absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-8 md:px-14 py-8 max-w-4xl'>
          <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold w-fit mb-4 sm:mb-5 backdrop-blur-md'>
            <ShieldCheck className='w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0' />
            <span className='truncate'>Laboratorio de Alta Complejidad</span>
          </div>

          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight'>
            Tu diagnóstico con la máxima{' '}
            <span className={`text-blue-400 inline-block transition-opacity duration-200 ${fade ? 'opacity-0' : 'opacity-100'}`}>
              {words[index]}
            </span>
          </h1>

          <p className='mt-3 sm:mt-5 text-sm sm:text-base md:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed'>
            Más de 25 años al servicio de la salud en Buenos Aires. Equipamiento automatizado de última generación y entrega online de resultados.
          </p>

          {/* Botones de acción rápida adaptados a pantallas móviles */}
          <div className='mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center'>
            <a
              href='#booking'
              className='flex items-center justify-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5 text-center text-sm sm:text-base'
            >
              <CalendarCheck className='w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0' />
              <span>Solicitá tu Turno Online</span>
            </a>

            <Link
              to='/login'
              className='flex items-center justify-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition text-center text-sm sm:text-base'
            >
              <UserCheck className='w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0' />
              <span>Portal Pacientes y Profesionales</span>
              <ArrowRight className='w-4 h-4 text-slate-300 flex-shrink-0' />
            </Link>
          </div>

          {/* Estadísticas de confianza */}
          <div className='mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-slate-700/60 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl'>
            <div className='text-center sm:text-left'>
              <span className='block text-xl sm:text-2xl md:text-3xl font-extrabold text-white'>+25</span>
              <span className='text-[10px] sm:text-xs md:text-sm text-slate-400'>Años de trayectoria</span>
            </div>
            <div className='text-center sm:text-left'>
              <span className='block text-xl sm:text-2xl md:text-3xl font-extrabold text-blue-400'>99.8%</span>
              <span className='text-[10px] sm:text-xs md:text-sm text-slate-400'>Confiabilidad</span>
            </div>
            <div className='text-center sm:text-left'>
              <span className='block text-xl sm:text-2xl md:text-3xl font-extrabold text-white'>+50k</span>
              <span className='text-[10px] sm:text-xs md:text-sm text-slate-400'>Pacientes anuales</span>
            </div>
          </div>
        </div>

        {/* Indicadores de diapositivas interactivos */}
        <div className='absolute bottom-4 sm:bottom-6 right-4 sm:right-8 z-30 flex items-center gap-1.5 sm:gap-2'>
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-6 sm:w-8 bg-blue-500' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Ir a diapositiva ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
