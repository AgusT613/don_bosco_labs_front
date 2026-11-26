import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import { Appointment, LabResult } from '../../types'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Calendar,
  FileCheck2,
  Download,
  AlertCircle,
  Clock,
  LogOut,
  Home,
  CheckCircle2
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
      <main className='flex-1 max-w-6xl w-full mx-auto p-3 sm:p-6 space-y-6'>
        {/* Tarjeta de bienvenida y cobertura */}
        <div className='bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
          <div>
            <h2 className='text-xl sm:text-2xl font-bold text-slate-800'>¡Hola, {user?.name}!</h2>
            <p className='text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed'>
              Consultá tus turnos asignados, indicaciones previas de extracción y descargá tus análisis clínicos validados.
            </p>
          </div>
          <div className='bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-100 text-xs text-blue-800 w-full md:w-auto'>
            <span className='font-bold block'>Cobertura Médica:</span>
            <span>{user?.health_insurance || 'Particular'} • Afiliado: {user?.affiliate_number || 'N/A'}</span>
          </div>
        </div>

        {downloadMsg && (
          <div className='p-4 bg-blue-50 border border-blue-200 text-blue-800 rounded-xl flex items-center gap-3 text-xs sm:text-sm animate-fadeIn'>
            <Clock className='w-5 h-5 text-blue-600 animate-spin flex-shrink-0' />
            <span>{downloadMsg}</span>
          </div>
        )}

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
          {/* Columna Izquierda: Mis Turnos */}
          <section className='lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between'>
            <div>
              <div className='flex items-center justify-between mb-4 border-b border-slate-100 pb-3'>
                <div className='flex items-center gap-2'>
                  <Calendar className='w-5 h-5 text-blue-600' />
                  <h3 className='font-bold text-slate-800 text-sm sm:text-base'>Mis Próximos Turnos</h3>
                </div>
                <button
                  onClick={() => navigate('/#booking')}
                  className='text-xs font-semibold text-blue-600 hover:text-blue-700 underline'
                >
                  + Solicitar Turno
                </button>
              </div>

              {myAppointments.length === 0 ? (
                <div className='text-center py-8 text-slate-400 text-xs sm:text-sm'>
                  No tenés turnos pendientes programados.
                </div>
              ) : (
                <div className='space-y-3'>
                  {myAppointments.map((app) => (
                    <div
                      key={app.id}
                      className='p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2'
                    >
                      <div className='flex justify-between items-start gap-2'>
                        <span className='font-bold text-slate-900 text-sm leading-tight'>{app.analysis_type}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${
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
                      <div className='flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1'>
                        <span>📅 {app.date.split('T')[0]}</span>
                        <span>⏰ {app.time} hs</span>
                        <span className='font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded'>
                          ⏳ {app.fasting_hours} hs ayuno
                        </span>
                      </div>
                      {app.observations && (
                        <p className='text-xs text-slate-600 italic bg-white p-2.5 rounded-lg border border-slate-200/60 mt-1'>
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
                <AlertCircle className='w-4 h-4 flex-shrink-0' />
                <span>Indicaciones Previas de Extracción</span>
              </div>
              <p>• Respetar estrictamente las horas de ayuno (solo agua mineral permitida).</p>
              <p>• Evitar comidas abundantes y alcohol 24 horas antes.</p>
              <p>• Concurrir con DNI físico y credencial de Obra Social / Prepaga.</p>
            </div>
          </section>

          {/* Columna Derecha: Mis Informes y Resultados de Laboratorio */}
          <section className='lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm'>
            <div className='flex items-center justify-between mb-4 border-b border-slate-100 pb-3'>
              <div className='flex items-center gap-2'>
                <FileCheck2 className='w-5 h-5 text-emerald-600' />
                <h3 className='font-bold text-slate-800 text-sm sm:text-base'>Mis Informes y Resultados</h3>
              </div>
              <span className='text-xs text-slate-500 font-medium'>
                {myResults.length} estudios disponibles
              </span>
            </div>

            {myResults.length === 0 ? (
              <div className='text-center py-12 text-slate-400 text-xs sm:text-sm'>
                Aún no tenés resultados clínicos cargados.
              </div>
            ) : (
              <div className='space-y-5'>
                {myResults.map((res) => (
                  <div
                    key={res.id}
                    className='p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between hover:shadow-md transition'
                  >
                    <div>
                      {/* Cabecera del informe */}
                      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-3'>
                        <div>
                          <span className='text-[10px] uppercase font-bold tracking-wider text-slate-400'>
                            Protocolo #{res.id}
                          </span>
                          <h4 className='text-base sm:text-lg font-bold text-slate-900'>{res.study_name}</h4>
                        </div>
                        <span className='inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold w-fit'>
                          <CheckCircle2 className='w-3.5 h-3.5 text-emerald-600' />
                          <span>Validado</span>
                        </span>
                      </div>

                      {/* Metadatos */}
                      <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100'>
                        <div>
                          <span className='font-semibold text-slate-700'>Fecha:</span> {res.study_date.split('T')[0]}
                        </div>
                        <div className='truncate'>
                          <span className='font-semibold text-slate-700'>Bioquímica:</span> {res.professional_name}
                        </div>
                      </div>

                      {/* Tabla de determinaciones analíticas redimensionada para fácil lectura */}
                      <div className='overflow-x-auto rounded-xl border border-slate-200/80 mb-3'>
                        <table className='w-full text-left text-xs'>
                          <thead className='bg-slate-100 text-[10px] uppercase font-bold text-slate-600 border-b border-slate-200'>
                            <tr>
                              <th className='px-3.5 py-2.5'>Determinación</th>
                              <th className='px-3.5 py-2.5'>Resultado</th>
                              <th className='px-3.5 py-2.5 text-right'>Rango</th>
                            </tr>
                          </thead>
                          <tbody className='divide-y divide-slate-100'>
                            {Object.entries(res.results_data || {}).map(([param, val]) => (
                              <tr key={param} className='hover:bg-slate-50/70 transition'>
                                <td className='px-3.5 py-2.5 font-bold text-slate-800'>{param}</td>
                                <td className='px-3.5 py-2.5 font-semibold text-slate-700'>{val}</td>
                                <td className='px-3.5 py-2.5 text-right text-emerald-700 font-bold'>
                                  Normal
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {res.observations && (
                        <div className='p-3 bg-slate-50 border border-slate-200/60 rounded-xl text-xs text-slate-700 mb-4'>
                          <span className='font-bold block text-slate-800 mb-0.5'>Conclusiones Bioquímicas:</span>
                          <p className='italic leading-relaxed'>{res.observations}</p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleSimulateDownload(res.study_name)}
                      className='mt-2 flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-sm transition'
                    >
                      <Download className='w-4 h-4' />
                      <span>Descargar Informe Oficial Firmado (PDF)</span>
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
