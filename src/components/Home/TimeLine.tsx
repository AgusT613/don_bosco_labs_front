import React from 'react'
import { ShieldCheck, FileSpreadsheet, GraduationCap, Building2 } from 'lucide-react'
import { TimeLineArticle } from '../TimeLineArticle'

export const TimeLine: React.FC = () => {
  return (
    <section id='timeline' className='py-8 scroll-mt-24'>
      <div className='text-center max-w-2xl mx-auto mb-12'>
        <h2 className='text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight'>
          Nuestras Áreas y Servicios
        </h2>
        <p className='text-slate-600 text-base mt-2'>
          Servicio integral de diagnóstico para pacientes ambulatorios, internación y medicina laboral.
        </p>
      </div>

      <div className='flex flex-col items-center'>
        <TimeLineArticle
          title='Análisis Clínicos Automatizados'
          textDescription='Hematología computarizada, química clínica, coagulación, endocrinología y serología.'
        >
          <ShieldCheck className='w-6 h-6' />
        </TimeLineArticle>

        <TimeLineArticle
          title='Bacteriología y Antibiogramas'
          textDescription='Identificación bacteriana rápida y tipificación de susceptibilidad antibiótica informada por especialistas.'
        >
          <FileSpreadsheet className='w-6 h-6' />
        </TimeLineArticle>

        <TimeLineArticle
          title='Extraccionistas Universitarios Certificados'
          textDescription='Atención pediátrica y de adultos con técnicas de mínima molestia y estrictas normas de bioseguridad.'
        >
          <GraduationCap className='w-6 h-6' />
        </TimeLineArticle>

        <TimeLineArticle
          title='Medicina Laboral y Exámenes Periódicos'
          textDescription='Chequeos pre-ocupacionales y periódicos a empresas e instituciones con informes en 24 horas.'
          timeTextDescription='Servicio corporativo Don Bosco Empresas'
          timeLineReachEnd
        >
          <Building2 className='w-6 h-6' />
        </TimeLineArticle>
      </div>
    </section>
  )
}
