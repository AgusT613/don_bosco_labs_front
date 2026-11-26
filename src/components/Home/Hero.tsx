import React, { useEffect, useState } from 'react'
import heroImage1 from '../../assets/slider/portrait-successful-mid-adult-doctor-with-crossed-arms.jpg'
import heroImage2 from '../../assets/slider/young-asian-female-dentist-white-coat-posing-clinic-equipment.jpg'
import heroImage3 from '../../assets/slider/doctor-s-hand-holding-stethoscope-closeup.jpg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import { CalendarCheck, ShieldCheck, Activity, ArrowRight, UserCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import 'swiper/css/effect-fade'
import 'swiper/css'

export const Hero: React.FC = () => {
  const words = ['Precisión', 'Atención', 'Salud', 'Confianza']
  const [index, setIndex] = useState(0)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setFade(true)
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length)
        setFade(false)
      }, 250)
    }, 2800)

    return () => clearInterval(intervalId)
  }, [words.length])

  return (
    <section className='relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 mt-4'>
      {/* Slider de imágenes de fondo con oscurecimiento moderno */}
      <div className='relative h-[560px] md:h-[620px]'>
        <Swiper
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false
          }}
          effect='fade'
          modules={[Autoplay, EffectFade]}
          className='h-full w-full'
        >
          <SwiperSlide>
            <img
              className='object-cover object-top h-full w-full opacity-40'
              src={heroImage1}
              alt='Bioquímico y Médicos Don Bosco Labs'
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              className='object-cover object-center h-full w-full opacity-40'
              src={heroImage2}
              alt='Laboratorio de alta complejidad'
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              className='object-cover object-center h-full w-full opacity-40'
              src={heroImage3}
              alt='Diagnóstico clínico preciso'
            />
          </SwiperSlide>
        </Swiper>

        {/* Gradiente sobre la imagen para contraste y estética médica moderna */}
        <div className='absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10' />

        {/* Contenido Hero principal */}
        <div className='absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-14 max-w-4xl'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs md:text-sm font-semibold w-fit mb-5 backdrop-blur-md'>
            <ShieldCheck className='w-4 h-4 text-blue-400' />
            <span>Laboratorio de Análisis Clínicos de Alta Complejidad</span>
          </div>

          <h1 className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight'>
            Tu diagnóstico con la máxima{' '}
            <span className={`text-blue-400 inline-block transition-opacity duration-200 ${fade ? 'opacity-0' : 'opacity-100'}`}>
              {words[index]}
            </span>
          </h1>

          <p className='mt-5 text-base sm:text-lg md:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed'>
            Más de 25 años al servicio de la salud en Buenos Aires. Equipamiento automatizado de última generación y entrega online de resultados.
          </p>

          {/* Botones de acción rápida */}
          <div className='mt-8 flex flex-wrap gap-4 items-center'>
            <a
              href='#booking'
              className='flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5'
            >
              <CalendarCheck className='w-5 h-5' />
              <span>Solicitá tu Turno Online</span>
            </a>

            <Link
              to='/login'
              className='flex items-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition'
            >
              <UserCheck className='w-5 h-5 text-blue-400' />
              <span>Portal Pacientes y Profesionales</span>
              <ArrowRight className='w-4 h-4 text-slate-300' />
            </Link>
          </div>

          {/* Estadísticas de confianza */}
          <div className='mt-10 pt-6 border-t border-slate-700/60 grid grid-cols-3 gap-4 max-w-xl'>
            <div>
              <span className='block text-2xl md:text-3xl font-extrabold text-white'>+25</span>
              <span className='text-xs md:text-sm text-slate-400'>Años de trayectoria</span>
            </div>
            <div>
              <span className='block text-2xl md:text-3xl font-extrabold text-blue-400'>99.8%</span>
              <span className='text-xs md:text-sm text-slate-400'>Confiabilidad analítica</span>
            </div>
            <div>
              <span className='block text-2xl md:text-3xl font-extrabold text-white'>+50k</span>
              <span className='text-xs md:text-sm text-slate-400'>Pacientes anuales</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
