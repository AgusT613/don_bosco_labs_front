import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import { Appointment, LabResult } from '../../types'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Calendar,
  FileText,
  Download,
  AlertCircle,
  Clock,
  LogOut,
  Home,
  CheckCircle2,
  FileCheck
} from 'lucide-react'

export const PatientPanel: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [myAppointments, setMyAppointments] = useState<Appointment[]>([])
  const [myResults, setMyResults] = useState<LabResult[]>([])
  const [loading, setLoading] = useState(true)
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null)

  const loadPatientData = async () => {
    try {
      setLoading(true)
      const [apps, res] = await Promise.all([
        api.getAppointments(user?.id),
        api.getLabResults(user?.id)
      ])
      setMyAppointments(apps)
      setMyResults(res)
    } catch (err) {
      console.error('Error al cargar datos del paciente:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPatientData()
  }, [user?.id])

  const handleSimulateDownload = (studyName: string) => {
    setDownloadMsg(`Generando y descargando informe oficial en PDF para "${studyName}"...`)
    setTimeout(() => {
      setDownloadMsg(null)
      alert(`✅ Se descargó el informe firmado digitalmente: ${studyName}.pdf`)
    }, 1500)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className='min-h-screen bg-slate-100 flex flex-col'>
      {/* Top Header */}
      <header className='bg-blue-900 text-white px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-3 sm:gap-0 items-start sm:items-center justify-between border-b border-blue-800 shadow-md'>
        <div className='flex items-center gap-3'>
          <div className='p-2 bg-blue-600 rounded-xl flex-shrink-0'>
            <User className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          </div>
          <div>
            <h1 className='font-bold text-base sm:text-lg leading-tight'>Portal del Paciente</h1>
            <p className='text-xs text-blue-200 font-medium'>Don Bosco Labs • Turnos e Informes Clínicos</p>
          </div>
        </div>

        <div className='flex items-center justify-between w-full sm:w-auto gap-2 sm:gap-3'>
          <button
            onClick={() => navigate('/')}
            className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-950/80 hover:bg-blue-800 text-blue-200 text-xs font-semibold transition'
          >
            <Home className='w-4 h-4' />
            <span>Inicio</span>
          </button>
          <div className='hidden sm:flex flex-col text-right pr-2'>
            <span className='text-xs font-bold text-slate-100'>{user?.name} {user?.surname}</span>
            <span className='text-[10px] text-blue-300 font-semibold'>DNI: {user?.dni}</span>
          </div>
          <button
            onClick={handleLogout}
            className='flex items-center gap-1.5 px-3 py-1.5 bg-red-600/90 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition'
          >
            <LogOut className='w-4 h-4' />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6'>
        {/* Tarjeta de bienvenida y datos de cobertura */}
        <div className='bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
          <div>
            <h2 className='text-2xl font-bold text-slate-800'>¡Hola, {user?.name}!</h2>
            <p className='text-sm text-slate-500 mt-0.5'>
              Bienvenido a tu portal de salud. Acá podés ver tus próximos turnos, indicaciones de ayuno y descargar tus análisis.
            </p>
          </div>
          <div className='bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-100 text-xs text-blue-800'>
            <span className='font-semibold block'>Cobertura Médica:</span>
            <span>{user?.health_insurance || 'Particular'} • Afiliado: {user?.affiliate_number || 'N/A'}</span>
          </div>
        </div>

        {downloadMsg && (
          <div className='p-4 bg-blue-50 border border-blue-200 text-blue-800 rounded-xl flex items-center gap-3 text-sm animate-fadeIn'>
            <Clock className='w-5 h-5 text-blue-600 animate-spin flex-shrink-0' />
            <span>{downloadMsg}</span>
          </div>
        )}

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
          {/* Columna Izquierda: Mis Turnos */}
          <section className='lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between'>
            <div>
              <div className='flex items-center justify-between mb-4 border-b pb-3'>
                <div className='flex items-center gap-2'>
                  <Calendar className='w-5 h-5 text-blue-600' />
                  <h3 className='font-bold text-slate-800 text-base'>Mis Próximos Turnos</h3>
                </div>
                <button
                  onClick={() => navigate('/#booking')}
                  className='text-xs font-semibold text-blue-600 hover:text-blue-700 underline'
                >
                  + Solicitar Turno
                </button>
              </div>

              {myAppointments.length === 0 ? (
                <div className='text-center py-8 text-slate-400 text-sm'>
                  No tenés turnos pendientes programados.
                </div>
              ) : (
                <div className='space-y-3'>
                  {myAppointments.map((app) => (
                    <div
                      key={app.id}
                      className='p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2'
                    >
                      <div className='flex justify-between items-start'>
                        <span className='font-bold text-slate-800 text-sm'>{app.analysis_type}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            app.status === 'confirmado'
                              ? 'bg-emerald-100 text-emerald-800'
                              : app.status === 'completado'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {app.status.toUpperCase()}
                        </span>
                      </div>
                      <div className='flex items-center gap-4 text-xs text-slate-500'>
                        <span>📅 {app.date.split('T')[0]}</span>
                        <span>⏰ {app.time} hs</span>
                        <span>⏳ {app.fasting_hours} hs ayuno</span>
                      </div>
                      {app.observations && (
                        <p className='text-xs text-slate-600 italic bg-white p-2 rounded border border-slate-200/60 mt-1'>
                          Indicación: {app.observations}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Guía de ayuno */}
            <div className='mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200/80 text-amber-900 text-xs space-y-1.5'>
              <div className='flex items-center gap-1.5 font-bold text-amber-800'>
                <AlertCircle className='w-4 h-4' />
                <span>Indicaciones Previas de Extracción</span>
              </div>
              <p>• Respetar estrictamente el ayuno (solo se permite agua mineral en pequeñas cantidades).</p>
              <p>• Evitar comidas grasas y alcohol 24 horas antes del análisis.</p>
              <p>• Concurrir con DNI original y carnet de Obra Social o Prepaga.</p>
            </div>
          </section>

          {/* Columna Derecha: Mis Resultados y Estudios */}
          <section className='lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm'>
            <div className='flex items-center gap-2 mb-4 border-b pb-3'>
              <FileCheck className='w-5 h-5 text-emerald-600' />
              <h3 className='font-bold text-slate-800 text-base'>Mis Estudios y Resultados</h3>
            </div>

            {myResults.length === 0 ? (
              <div className='text-center py-12 text-slate-400 text-sm'>
                Aún no tenés resultados clínicos cargados.
              </div>
            ) : (
              <div className='space-y-4'>
                {myResults.map((res) => (
                  <div
                    key={res.id}
                    className='p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3'
                  >
                    <div className='flex justify-between items-start'>
                      <div>
                        <h4 className='font-bold text-slate-900 text-base'>{res.study_name}</h4>
                        <span className='text-xs text-slate-500'>
                          Fecha: {res.study_date.split('T')[0]} • Bioquímica: {res.professional_name}
                        </span>
                      </div>
                      <span className='px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold'>
                        Validado
                      </span>
                    </div>

                    {/* Tabla de determinaciones */}
                    <div className='bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1.5'>
                      <p className='font-semibold text-slate-700 uppercase tracking-wider text-[10px]'>
                        Valores Hallados:
                      </p>
                      {Object.entries(res.results_data || {}).map(([param, val]) => (
                        <div key={param} className='flex justify-between border-b border-slate-200/50 pb-1'>
                          <span className='text-slate-600'>{param}:</span>
                          <span className='font-semibold text-slate-800'>{val}</span>
                        </div>
                      ))}
                    </div>

                    {res.observations && (
                      <p className='text-xs text-slate-600 italic'>
                        Informe: {res.observations}
                      </p>
                    )}

                    <button
                      onClick={() => handleSimulateDownload(res.study_name)}
                      className='mt-1 flex items-center justify-center gap-2 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition'
                    >
                      <Download className='w-4 h-4' />
                      <span>Descargar Informe Firmado (PDF)</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
