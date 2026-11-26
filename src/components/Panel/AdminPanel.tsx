import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import { User, Appointment, LabResult } from '../../types'
import { useNavigate } from 'react-router-dom'
import {
  Users,
  CalendarCheck,
  FlaskConical,
  LogOut,
  ShieldCheck,
  UserPlus,
  Trash2,
  Activity,
  CheckCircle,
  Clock,
  Home
} from 'lucide-react'

export const AdminPanel: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [usersList, setUsersList] = useState<User[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [labResults, setLabResults] = useState<LabResult[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'users' | 'appointments' | 'results'>('users')
  const [showNewUserModal, setShowNewUserModal] = useState(false)

  // Formulario nuevo usuario
  const [newName, setNewName] = useState('')
  const [newSurname, setNewSurname] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newDni, setNewDni] = useState('')
  const [newRole, setNewRole] = useState<'admin' | 'professional' | 'patient'>('professional')
  const [modalMsg, setModalMsg] = useState<string | null>(null)

  const loadData = async () => {
    try {
      setLoading(true)
      const [uData, aData, rData] = await Promise.all([
        api.getUsers(),
        api.getAppointments(),
        api.getLabResults()
      ])
      setUsersList(uData)
      setAppointments(aData)
      setLabResults(rData)
    } catch (err) {
      console.error('Error al cargar datos del panel admin:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleDeleteUser = async (id: number) => {
    if (!window.confirm(`¿Seguro que deseás eliminar al usuario #${id}?`)) return
    try {
      await api.deleteUser(id)
      setUsersList((prev) => prev.filter((u) => u.id !== id))
    } catch (err) {
      alert('Error al eliminar usuario')
    }
  }

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setModalMsg(null)
    try {
      const res = await api.createUser({
        name: newName,
        surname: newSurname,
        email: newEmail,
        password: newPassword,
        dni: newDni,
        role: newRole
      })
      setUsersList([res.data, ...usersList])
      setShowNewUserModal(false)
      setNewName('')
      setNewSurname('')
      setNewEmail('')
      setNewPassword('')
      setNewDni('')
    } catch (err: any) {
      setModalMsg(err.message || 'Error al crear usuario')
    }
  }

  const handleUpdateAppointment = async (id: number, status: string) => {
    try {
      await api.updateAppointmentStatus(id, status)
      setAppointments((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: status as any } : app))
      )
    } catch (err) {
      alert('Error al actualizar turno')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className='min-h-screen bg-slate-100 flex flex-col'>
      {/* Top Navbar */}
      <header className='bg-slate-900 text-white px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-3 sm:gap-0 items-start sm:items-center justify-between border-b border-slate-800 shadow-md'>
        <div className='flex items-center gap-3'>
          <div className='p-2 bg-purple-600 rounded-xl flex-shrink-0'>
            <ShieldCheck className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          </div>
          <div>
            <h1 className='font-bold text-base sm:text-lg leading-tight'>Panel de Administración General</h1>
            <p className='text-xs text-purple-300 font-medium'>Don Bosco Labs • Control y Auditoría RBAC</p>
          </div>
        </div>

        <div className='flex items-center justify-between w-full sm:w-auto gap-2 sm:gap-3'>
          <button
            onClick={() => navigate('/')}
            className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition'
          >
            <Home className='w-4 h-4' />
            <span>Ver Sitio</span>
          </button>
          <div className='hidden sm:flex flex-col text-right pr-2'>
            <span className='text-xs font-bold text-slate-200'>{user?.name} {user?.surname}</span>
            <span className='text-[10px] text-purple-400 uppercase font-semibold'>Rol: {user?.role}</span>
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
        {/* Metricas rápidas */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          <div className='bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between'>
            <div>
              <p className='text-xs font-medium text-slate-500 uppercase'>Usuarios del Sistema</p>
              <h3 className='text-2xl font-extrabold text-slate-800 mt-1'>{usersList.length}</h3>
              <span className='text-[11px] text-purple-600 font-semibold'>Admin, Profesionales, Pacientes</span>
            </div>
            <div className='p-3 bg-purple-50 text-purple-600 rounded-xl'>
              <Users className='w-6 h-6' />
            </div>
          </div>

          <div className='bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between'>
            <div>
              <p className='text-xs font-medium text-slate-500 uppercase'>Turnos Registrados</p>
              <h3 className='text-2xl font-extrabold text-slate-800 mt-1'>{appointments.length}</h3>
              <span className='text-[11px] text-blue-600 font-semibold'>Gestión clínica online</span>
            </div>
            <div className='p-3 bg-blue-50 text-blue-600 rounded-xl'>
              <CalendarCheck className='w-6 h-6' />
            </div>
          </div>

          <div className='bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between'>
            <div>
              <p className='text-xs font-medium text-slate-500 uppercase'>Estudios de Laboratorio</p>
              <h3 className='text-2xl font-extrabold text-slate-800 mt-1'>{labResults.length}</h3>
              <span className='text-[11px] text-emerald-600 font-semibold'>Informes y determinaciones</span>
            </div>
            <div className='p-3 bg-emerald-50 text-emerald-600 rounded-xl'>
              <FlaskConical className='w-6 h-6' />
            </div>
          </div>

          <div className='bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between'>
            <div>
              <p className='text-xs font-medium text-slate-500 uppercase'>Estado Base de Datos</p>
              <h3 className='text-xl font-bold text-emerald-600 mt-1'>PostgreSQL Conectado</h3>
              <span className='text-[11px] text-slate-400'>Docker Alpine v15</span>
            </div>
            <div className='p-3 bg-emerald-50 text-emerald-600 rounded-xl'>
              <Activity className='w-6 h-6' />
            </div>
          </div>
        </div>

        {/* Tabs de control */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200 p-6'>
          <div className='flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4'>
            <div className='flex gap-2'>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === 'users' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Usuarios y Personal
              </button>
              <button
                onClick={() => setActiveTab('appointments')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === 'appointments' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Turnos ({appointments.length})
              </button>
              <button
                onClick={() => setActiveTab('results')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === 'results' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Estudios Clínicos ({labResults.length})
              </button>
            </div>

            {activeTab === 'users' && (
              <button
                onClick={() => setShowNewUserModal(true)}
                className='flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition shadow-sm'
              >
                <UserPlus className='w-4 h-4' />
                <span>Nuevo Usuario / Personal</span>
              </button>
            )}
          </div>

          {/* TAB 1: USUARIOS */}
          {activeTab === 'users' && (
            <div className='mt-6 overflow-x-auto rounded-xl border border-slate-200/90'>
              <table className='w-full min-w-[640px] text-left text-xs sm:text-sm text-slate-600'>
                <thead className='bg-slate-50 text-[11px] sm:text-xs uppercase text-slate-700 font-bold border-b border-slate-200'>
                  <tr>
                    <th className='px-4 sm:px-6 py-3.5'>ID</th>
                    <th className='px-4 sm:px-6 py-3.5'>Nombre y Apellido</th>
                    <th className='px-4 sm:px-6 py-3.5'>Email</th>
                    <th className='px-4 sm:px-6 py-3.5'>DNI</th>
                    <th className='px-4 sm:px-6 py-3.5'>Rol</th>
                    <th className='px-4 sm:px-6 py-3.5'>Obra Social</th>
                    <th className='px-4 sm:px-6 py-3.5 text-right'>Acción</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100'>
                  {usersList.map((u) => (
                    <tr key={u.id} className='hover:bg-slate-50 transition'>
                      <td className='px-4 sm:px-6 py-3.5 font-bold text-slate-900'>#{u.id}</td>
                      <td className='px-4 sm:px-6 py-3.5 font-semibold text-slate-900'>{u.name} {u.surname}</td>
                      <td className='px-4 sm:px-6 py-3.5 text-slate-600'>{u.email}</td>
                      <td className='px-4 sm:px-6 py-3.5'>{u.dni}</td>
                      <td className='px-4 sm:px-6 py-3.5'>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            u.role === 'admin'
                              ? 'bg-purple-100 text-purple-700'
                              : u.role === 'professional'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {u.role === 'admin' ? 'Administrador' : u.role === 'professional' ? 'Profesional' : 'Paciente'}
                        </span>
                      </td>
                      <td className='px-4 sm:px-6 py-3.5 text-slate-600'>{u.health_insurance || '-'}</td>
                      <td className='px-4 sm:px-6 py-3.5 text-right'>
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className='p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition'
                          title='Eliminar Usuario'
                        >
                          <Trash2 className='w-4 h-4' />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 2: TURNOS */}
          {activeTab === 'appointments' && (
            <div className='mt-6 overflow-x-auto rounded-xl border border-slate-200/90'>
              <table className='w-full min-w-[640px] text-left text-xs sm:text-sm text-slate-600'>
                <thead className='bg-slate-50 text-[11px] sm:text-xs uppercase text-slate-700 font-bold border-b border-slate-200'>
                  <tr>
                    <th className='px-4 sm:px-6 py-3.5'>ID</th>
                    <th className='px-4 sm:px-6 py-3.5'>Paciente</th>
                    <th className='px-4 sm:px-6 py-3.5'>DNI</th>
                    <th className='px-4 sm:px-6 py-3.5'>Estudio Solicitado</th>
                    <th className='px-4 sm:px-6 py-3.5'>Fecha y Hora</th>
                    <th className='px-4 sm:px-6 py-3.5'>Estado</th>
                    <th className='px-4 sm:px-6 py-3.5'>Cambiar Estado</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100'>
                  {appointments.map((a) => (
                    <tr key={a.id} className='hover:bg-slate-50 transition'>
                      <td className='px-4 sm:px-6 py-3.5 font-bold'>#{a.id}</td>
                      <td className='px-4 sm:px-6 py-3.5 font-semibold text-slate-900'>{a.patient_name}</td>
                      <td className='px-4 sm:px-6 py-3.5'>{a.patient_dni || '-'}</td>
                      <td className='px-4 sm:px-6 py-3.5 text-slate-800 font-semibold'>{a.analysis_type}</td>
                      <td className='px-4 sm:px-6 py-3.5'>{a.date.split('T')[0]} - {a.time}</td>
                      <td className='px-4 sm:px-6 py-3.5'>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            a.status === 'confirmado'
                              ? 'bg-emerald-100 text-emerald-700'
                              : a.status === 'pendiente'
                              ? 'bg-amber-100 text-amber-700'
                              : a.status === 'completado'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className='px-4 sm:px-6 py-3.5'>
                        <select
                          value={a.status}
                          onChange={(e) => handleUpdateAppointment(a.id, e.target.value)}
                          className='text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium'
                        >
                          <option value='pendiente'>Pendiente</option>
                          <option value='confirmado'>Confirmado</option>
                          <option value='en_espera'>En Sala de Espera</option>
                          <option value='completado'>Completado</option>
                          <option value='cancelado'>Cancelado</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 3: ESTUDIOS */}
          {activeTab === 'results' && (
            <div className='mt-6 overflow-x-auto rounded-xl border border-slate-200/90'>
              <table className='w-full min-w-[640px] text-left text-xs sm:text-sm text-slate-600'>
                <thead className='bg-slate-50 text-[11px] sm:text-xs uppercase text-slate-700 font-bold border-b border-slate-200'>
                  <tr>
                    <th className='px-4 sm:px-6 py-3.5'>ID</th>
                    <th className='px-4 sm:px-6 py-3.5'>Estudio</th>
                    <th className='px-4 sm:px-6 py-3.5'>Bioquímico Responsable</th>
                    <th className='px-4 sm:px-6 py-3.5'>Fecha</th>
                    <th className='px-4 sm:px-6 py-3.5'>Estado</th>
                    <th className='px-4 sm:px-6 py-3.5'>Observaciones</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100'>
                  {labResults.map((r) => (
                    <tr key={r.id} className='hover:bg-slate-50 transition'>
                      <td className='px-4 py-3 font-semibold'>#{r.id}</td>
                      <td className='px-4 py-3 font-medium text-slate-900'>{r.study_name}</td>
                      <td className='px-4 py-3'>{r.professional_name}</td>
                      <td className='px-4 py-3'>{r.study_date.split('T')[0]}</td>
                      <td className='px-4 py-3'>
                        <span className='px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold'>
                          {r.status}
                        </span>
                      </td>
                      <td className='px-4 py-3 text-xs text-slate-500 max-w-xs truncate'>{r.observations || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modal Alta Usuario */}
      {showNewUserModal && (
        <div className='fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 animate-fadeIn'>
            <h3 className='text-xl font-bold text-slate-800 mb-4'>Crear Nuevo Usuario / Personal</h3>
            {modalMsg && <div className='mb-3 text-xs text-red-600 font-medium'>{modalMsg}</div>}
            <form onSubmit={handleCreateUser} className='space-y-3.5 text-sm'>
              <div className='grid grid-cols-2 gap-3'>
                <div>
                  <label className='font-semibold text-xs text-slate-700'>Nombre</label>
                  <input
                    required
                    type='text'
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className='w-full px-3 py-2 border rounded-lg'
                    placeholder='María'
                  />
                </div>
                <div>
                  <label className='font-semibold text-xs text-slate-700'>Apellido</label>
                  <input
                    required
                    type='text'
                    value={newSurname}
                    onChange={(e) => setNewSurname(e.target.value)}
                    className='w-full px-3 py-2 border rounded-lg'
                    placeholder='Gómez'
                  />
                </div>
              </div>

              <div>
                <label className='font-semibold text-xs text-slate-700'>Email</label>
                <input
                  required
                  type='email'
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className='w-full px-3 py-2 border rounded-lg'
                  placeholder='mgomez@donboscolabs.com.ar'
                />
              </div>

              <div className='grid grid-cols-2 gap-3'>
                <div>
                  <label className='font-semibold text-xs text-slate-700'>DNI</label>
                  <input
                    required
                    type='text'
                    value={newDni}
                    onChange={(e) => setNewDni(e.target.value)}
                    className='w-full px-3 py-2 border rounded-lg'
                    placeholder='32123456'
                  />
                </div>
                <div>
                  <label className='font-semibold text-xs text-slate-700'>Rol</label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as any)}
                    className='w-full px-3 py-2 border rounded-lg bg-white'
                  >
                    <option value='professional'>Profesional (Bioquímico/Médico)</option>
                    <option value='patient'>Paciente</option>
                    <option value='admin'>Administrador</option>
                  </select>
                </div>
              </div>

              <div>
                <label className='font-semibold text-xs text-slate-700'>Contraseña</label>
                <input
                  required
                  type='password'
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className='w-full px-3 py-2 border rounded-lg'
                  placeholder='••••••••'
                />
              </div>

              <div className='flex justify-end gap-2 pt-3 border-t'>
                <button
                  type='button'
                  onClick={() => setShowNewUserModal(false)}
                  className='px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium'
                >
                  Cancelar
                </button>
                <button
                  type='submit'
                  className='px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold'
                >
                  Guardar Usuario
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
