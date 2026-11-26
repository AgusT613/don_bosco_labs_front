import { z } from 'zod'

// Esquema de validación para Solicitud de Turno
export const appointmentSchema = z.object({
  fullName: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(80, 'El nombre no puede superar los 80 caracteres'),
  email: z
    .string()
    .min(1, 'El correo electrónico es obligatorio')
    .email('Ingresá un correo electrónico válido (ej: nombre@dominio.com)'),
  telephone: z
    .string()
    .min(8, 'Ingresá un número de teléfono válido (mínimo 8 dígitos)'),
  dni: z
    .string()
    .regex(/^\d{7,9}$/, 'Ingresá un DNI argentino válido (entre 7 y 9 números, sin puntos)'),
  date: z
    .string()
    .min(1, 'Seleccioná la fecha deseada para el turno'),
  time: z
    .string()
    .min(1, 'Seleccioná el horario deseado'),
  analysisType: z
    .string()
    .min(1, 'Seleccioná el estudio o análisis a realizar'),
  fastingHours: z
    .union([z.number(), z.string()])
    .transform((val) => Number(val) || 8),
  description: z
    .string()
    .optional()
})

export type AppointmentFormData = {
  fullName: string
  email: string
  telephone: string
  dni: string
  date: string
  time: string
  analysisType: string
  fastingHours: number | string
  description?: string
}

// Esquema de validación para Inicio de Sesión
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo electrónico es obligatorio')
    .email('Ingresá un correo electrónico válido'),
  password: z
    .string()
    .min(4, 'La contraseña debe tener al menos 4 caracteres')
})

export type LoginFormData = z.infer<typeof loginSchema>

// Esquema de Formulario de Contacto
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z
    .string()
    .min(1, 'Ingresá tu correo electrónico')
    .email('Correo electrónico no válido'),
  phone: z
    .string()
    .optional(),
  message: z
    .string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
})

export type ContactFormData = z.infer<typeof contactSchema>

// Esquema de Carga de Paciente / Usuario por Admin
export const userFormSchema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  surname: z.string().min(2, 'Apellido requerido'),
  email: z.string().email('Email no válido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  dni: z.string().regex(/^\d{7,9}$/, 'DNI debe tener 7 a 9 dígitos'),
  phone: z.string().optional(),
  address: z.string().optional(),
  role: z.enum(['admin', 'professional', 'patient']),
  health_insurance: z.string().optional(),
  affiliate_number: z.string().optional()
})

export type UserFormData = z.infer<typeof userFormSchema>
