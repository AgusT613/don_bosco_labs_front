import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import { Appointment, LabResult } from '../../types'
import { useNavigate } from 'react-router-dom'
import {
  Stethoscope,
  FlaskConical,
  CalendarCheck,
  CheckCircle2,
  Clock,
  LogOut,
  FileText,
  Home,
  PlusCircle,
  AlertCircle
} from 'lucide-react'

export const ProfessionalPanel: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [labResults, setLabResults] = useState<LabResult[]>([])
  const [loading, setLoading] = useState(true)
  const [showResultModal, setShowResultModal] = useState(false)
  const [selectedAppId, setSelectedAppId] = useState<number | undefined>(undefined)

  // Carga de nuevo resultado
  const [patientId, setPatientId] = useState('4')
  const [studyName, setStudyName] = useState('Hemograma Completo')
  const [observations, setObservations] = useState('')
  const [param1Name, setParam1Name] = useState('Glucemia')
  const [param1Value, setParam1Value] = useState('92 mg/dL (Ref: 70-110)')
  const [param2Name, setParam2Name] = useState('Hemoglobina')
  const [param2Value, setParam2Value] = useState('14.2 g/dL (Ref: 12-16)')
  const [modalSuccess, setModalSuccess] = useState<string | null>(null)

  const loadData = async () => {
    try {
      setLoading(true)
      const [apps, res] = await Promise.all([
        api.getAppointments(),
        api.getLabResults()
      ])
      setAppointments(apps)
      setLabResults(res)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await api.updateAppointmentStatus(id, status)
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: status as any } : a))
      )
    } catch (err) {
      alert('Error al actualizar estado')
    }
  }

  const handleCreateResult = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const resultsData: Record<string, string> = {
        [param1Name]: param1Value,
        [param2Name]: param2Value
      }
      const res = await api.createLabResult({
        appointment_id: selectedAppId,
        patient_id: Number(patientId),
        professional_name: `${user?.name} ${user?.surname} (Bioquímica MP 4821)`,
        study_name: studyName,
        status: 'validado',
        results_data: resultsData,
        observations: observations || 'Parámetros bioquímicos informados y validados.'
      })
      setLabResults([res.data, ...labResults])
      setModalSuccess('¡Resultado validado y guardado correctamente!')
      setTimeout(() => {
        setShowResultModal(false)
        setModalSuccess(null)
      }, 1200)
    } catch (err) {
      alert('Error al guardar resultado')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className='min-h-screen bg-slate-100 flex flex-col'>
      {/* Top Header */}
      <header className='bg-emerald-900 text-white px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-3 sm:gap-0 items-start sm:items-center justify-between border-b border-emerald-800 shadow-md'>
        <div className='flex items-center gap-3'>
          <div className='p-2 bg-emerald-600 rounded-xl flex-shrink-0'>
            <Stethoscope className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          </div>
          <div>
            <h1 className='font-bold text-base sm:text-lg leading-tight'>Panel de Bioquímicos y Profesionales</h1>
            <p className='text-xs text-emerald-200 font-medium'>Área Analítica y Validación de Protocolos</p>
          </div>
        </div>

        <div className='flex items-center justify-between w-full sm:w-auto gap-2 sm:gap-3'>
          <button
            onClick={() => navigate('/')}
            className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-800 text-emerald-200 text-xs font-semibold transition'
          >
            <Home className='w-4 h-4' />
            <span>Inicio</span>
          </button>
          <div className='hidden sm:flex flex-col text-right pr-2'>
            <span className='text-xs font-bold text-slate-100'>{user?.name} {user?.surname}</span>
            <span className='text-[10px] text-emerald-300 font-semibold uppercase'>Bioquímica Clínica</span>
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
      <main className='flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6'>
        {/* Banner de Carga Rápida */}
        <div className='bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4'>
          <div>
            <h2 className='text-xl font-bold text-slate-800'>Bandeja de Entrada Analítica</h2>
            <p className='text-sm text-slate-500 mt-1'>
              Podés registrar determinaciones bioquímicas, validar resultados con firma electrónica y actualizar estados de turnos.
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedAppId(undefined)
              setShowResultModal(true)
            }}
            className='flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition'
          >
            <PlusCircle className='w-5 h-5' />
            <span>Cargar y Validar Estudio</span>
          </button>
        </div>

        {/* Listado de Turnos y Extracciones */}
        <div className='bg-white rounded-2xl p-6 border border-slate-200 shadow-sm'>
          <div className='flex items-center justify-between mb-4 border-b pb-3'>
            <div className='flex items-center gap-2'>
              <CalendarCheck className='w-5 h-5 text-emerald-600' />
              <h3 className='font-bold text-slate-800 text-base'>Turnos y Extracciones Programadas</h3>
            </div>
            <span className='text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full'>
              {appointments.length} Pacientes en cola
            </span>
          </div>

          <div className='overflow-x-auto'>
            <table className='w-full text-left text-sm text-slate-600'>
              <thead className='bg-slate-100 text-xs uppercase text-slate-700 font-bold'>
                <tr>
                  <th className='px-4 py-3'>Horario</th>
                  <th className='px-4 py-3'>Paciente</th>
                  <th className='px-4 py-3'>DNI</th>
                  <th className='px-4 py-3'>Análisis</th>
                  <th className='px-4 py-3'>Ayuno</th>
                  <th className='px-4 py-3'>Estado</th>
                  <th className='px-4 py-3 text-right'>Acción</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-slate-100'>
                {appointments.map((a) => (
                  <tr key={a.id} className='hover:bg-slate-50 transition'>
                    <td className='px-4 py-3 font-semibold text-slate-800'>{a.time} hs</td>
                    <td className='px-4 py-3 font-medium text-slate-900'>{a.patient_name}</td>
                    <td className='px-4 py-3'>{a.patient_dni || '-'}</td>
                    <td className='px-4 py-3 text-emerald-800 font-medium'>{a.analysis_type}</td>
                    <td className='px-4 py-3 text-xs'>{a.fasting_hours} hs ayuno</td>
                    <td className='px-4 py-3'>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          a.status === 'completado'
                            ? 'bg-blue-100 text-blue-700'
                            : a.status === 'confirmado'
                            ? 'bg-emerald-100 text-emerald-700'
                            : a.status === 'en_espera'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className='px-4 py-3 text-right space-x-2'>
                      {a.status !== 'completado' && (
                        <button
                          onClick={() => handleUpdateStatus(a.id, 'completado')}
                          className='px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition'
                        >
                          Atendido
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setSelectedAppId(a.id)
                          setStudyName(a.analysis_type)
                          setShowResultModal(true)
                        }}
                        className='px-2.5 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition'
                      >
                        Cargar Informe
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Estudios Validados Recientes */}
        <div className='bg-white rounded-2xl p-6 border border-slate-200 shadow-sm'>
          <div className='flex items-center gap-2 mb-4 border-b pb-3'>
            <FlaskConical className='w-5 h-5 text-emerald-600' />
            <h3 className='font-bold text-slate-800 text-base'>Protocolos Bioquímicos Informados</h3>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {labResults.map((r) => (
              <div key={r.id} className='p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between'>
                <div>
                  <div className='flex justify-between items-start'>
                    <h4 className='font-bold text-slate-900 text-base'>{r.study_name}</h4>
                    <span className='px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold'>
                      {r.status.toUpperCase()}
                    </span>
                  </div>
                  <p className='text-xs text-slate-500 mt-1'>
                    Firmado por: <strong>{r.professional_name}</strong> • Fecha: {r.study_date.split('T')[0]}
                  </p>

                  <div className='mt-3 bg-white p-3 rounded-lg border border-slate-200 text-xs space-y-1'>
                    <p className='font-semibold text-slate-700 text-[11px] uppercase tracking-wider mb-1'>
                      Determinaciones Analíticas:
                    </p>
                    {Object.entries(r.results_data || {}).map(([param, val]) => (
                      <div key={param} className='flex justify-between border-b border-slate-100 pb-1'>
                        <span className='text-slate-600'>{param}:</span>
                        <span className='font-medium text-slate-900'>{val}</span>
                      </div>
                    ))}
                  </div>

                  {r.observations && (
                    <p className='mt-2 text-xs text-slate-600 italic'>
                      Obs: {r.observations}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal Carga Estudio */}
      {showResultModal && (
        <div className='fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 animate-fadeIn'>
            <h3 className='text-xl font-bold text-slate-800 mb-2'>Cargar Informe de Laboratorio</h3>
            <p className='text-xs text-slate-500 mb-4'>Ingresá los valores de referencia y firmá el protocolo.</p>

            {modalSuccess && (
              <div className='mb-4 p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2'>
                <CheckCircle2 className='w-4 h-4' />
                <span>{modalSuccess}</span>
              </div>
            )}

            <form onSubmit={handleCreateResult} className='space-y-3 text-sm'>
              <div>
                <label className='font-semibold text-xs text-slate-700'>Nombre del Estudio</label>
                <input
                  type='text'
                  value={studyName}
                  onChange={(e) => setStudyName(e.target.value)}
                  className='w-full px-3 py-2 border rounded-lg'
                  required
                />
              </div>

              <div className='p-3 bg-slate-50 border rounded-xl space-y-2'>
                <span className='text-xs font-bold text-slate-700 block'>Determinación 1:</span>
                <div className='grid grid-cols-2 gap-2'>
                  <input
                    type='text'
                    value={param1Name}
                    onChange={(e) => setParam1Name(e.target.value)}
                    placeholder='Parámetro'
                    className='px-2.5 py-1.5 border rounded text-xs'
                  />
                  <input
                    type='text'
                    value={param1Value}
                    onChange={(e) => setParam1Value(e.target.value)}
                    placeholder='Valor y referencia'
                    className='px-2.5 py-1.5 border rounded text-xs'
                  />
                </div>
              </div>

              <div className='p-3 bg-slate-50 border rounded-xl space-y-2'>
                <span className='text-xs font-bold text-slate-700 block'>Determinación 2:</span>
                <div className='grid grid-cols-2 gap-2'>
                  <input
                    type='text'
                    value={param2Name}
                    onChange={(e) => setParam2Name(e.target.value)}
                    placeholder='Parámetro'
                    className='px-2.5 py-1.5 border rounded text-xs'
                  />
                  <input
                    type='text'
                    value={param2Value}
                    onChange={(e) => setParam2Value(e.target.value)}
                    placeholder='Valor y referencia'
                    className='px-2.5 py-1.5 border rounded text-xs'
                  />
                </div>
              </div>

              <div>
                <label className='font-semibold text-xs text-slate-700'>Conclusiones Bioquímicas</label>
                <textarea
                  rows={2}
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder='Parámetros normales, muestra sin hemólisis...'
                  className='w-full px-3 py-2 border rounded-lg text-xs'
                />
              </div>

              <div className='flex justify-end gap-2 pt-3 border-t'>
                <button
                  type='button'
                  onClick={() => setShowResultModal(false)}
                  className='px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-xs font-semibold'
                >
                  Cancelar
                </button>
                <button
                  type='submit'
                  className='px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow'
                >
                  Validar y Emitir Resultado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
