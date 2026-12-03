import { Appointment, LabResult, LoginResponse, User } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_REST_URL || 'http://localhost:8080'

export class ServerUnavailableError extends Error {
  constructor (message = 'El servidor no está disponible en este momento.') {
    super(message)
    this.name = 'ServerUnavailableError'
  }
}

async function safeFetch (input: string, init?: RequestInit): Promise<Response> {
  let res: Response
  try {
    res = await fetch(input, init)
  } catch {
    throw new ServerUnavailableError()
  }
  if (res.status >= 500) {
    throw new ServerUnavailableError()
  }
  return res
}

const getHeaders = (token?: string | null) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

export const api = {
  async checkHealth (): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/health`, {
        method: 'GET',
        cache: 'no-store',
        signal: AbortSignal.timeout(5000)
      })
      if (!res.ok) return false
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('application/json')) return false
      const data = await res.json().catch(() => null)
      return data?.status === 'ok'
    } catch {
      return false
    }
  },

  // Autenticación
  async login (credentials: { email: string; password: string }): Promise<LoginResponse> {
    const res = await safeFetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials)
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Error de autenticación' }))
      throw new Error(err.message || 'Credenciales inválidas')
    }
    return res.json()
  },

  async getMe (token: string): Promise<User> {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: getHeaders(token)
    })
    if (!res.ok) throw new Error('Sesión no válida o expirada')
    return res.json()
  },

  // Turnos (Appointments)
  async getAppointments (patientId?: number, status?: string): Promise<Appointment[]> {
    const params = new URLSearchParams()
    if (patientId) params.append('patient_id', patientId.toString())
    if (status) params.append('status', status)

    const res = await fetch(`${API_BASE_URL}/api/appointments?${params.toString()}`)
    if (!res.ok) throw new Error('Error al obtener turnos')
    return res.json()
  },

  async createAppointment (data: Partial<Appointment>): Promise<{ message: string; data: Appointment }> {
    const res = await safeFetch(`${API_BASE_URL}/api/appointments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Error al solicitar turno' }))
      throw new Error(err.message || 'Error al solicitar turno')
    }
    return res.json()
  },

  async updateAppointmentStatus (id: number, status: string): Promise<{ message: string; data: Appointment }> {
    const res = await fetch(`${API_BASE_URL}/api/appointments/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    })
    if (!res.ok) throw new Error('Error al actualizar turno')
    return res.json()
  },

  // Estudios y Resultados
  async getLabResults (patientId?: number): Promise<LabResult[]> {
    const params = new URLSearchParams()
    if (patientId) params.append('patient_id', patientId.toString())

    const res = await fetch(`${API_BASE_URL}/api/lab-results?${params.toString()}`)
    if (!res.ok) throw new Error('Error al obtener análisis clínicos')
    return res.json()
  },

  async createLabResult (data: Partial<LabResult>): Promise<{ message: string; data: LabResult }> {
    const res = await fetch(`${API_BASE_URL}/api/lab-results`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Error al cargar resultado de laboratorio')
    return res.json()
  },

  async updateLabResult (id: number, data: Partial<LabResult>): Promise<{ message: string; data: LabResult }> {
    const res = await fetch(`${API_BASE_URL}/api/lab-results/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Error al actualizar análisis clínico')
    return res.json()
  },

  // Usuarios (Admin)
  async getUsers (role?: string): Promise<User[]> {
    const params = new URLSearchParams()
    if (role) params.append('role', role)

    const res = await fetch(`${API_BASE_URL}/api/users?${params.toString()}`)
    if (!res.ok) throw new Error('Error al listar usuarios')
    return res.json()
  },

  async createUser (data: Partial<User>): Promise<{ message: string; data: User }> {
    const res = await fetch(`${API_BASE_URL}/api/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Error al registrar usuario' }))
      throw new Error(err.message || 'Error al crear usuario')
    }
    return res.json()
  },

  async deleteUser (id: number): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Error al eliminar usuario')
    return res.json()
  }
}
