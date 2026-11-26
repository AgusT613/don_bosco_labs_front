# Don Bosco Labs — Frontend

Portal web y sistema de gestión integral para **Don Bosco Labs**, un laboratorio ficticio de análisis clínicos de alta complejidad en Argentina. La plataforma cuenta con una landing page moderna e interactiva, gestión de turnos online y un portal de autogestión con control de acceso basado en roles (**RBAC**).

---

## 🚀 Tecnologías Principales

- **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) (strict mode, validación de tipos sin errores)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) (diseño responsivo móvil y desktop)
- **Enrutamiento:** [React Router DOM v6](https://reactrouter.com/)
- **Formularios y Validación:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) con mensajes adaptados al español de Argentina
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Notificaciones:** [React Toastify](https://fkhadra.github.io/react-toastify/)
- **Contenedorización:** Dockerfile para pruebas de producción local con Node 18 (`vite preview`)

---

## 📋 Funcionalidades

1. **Página Principal (Landing Page):**
   - Hero dinámico con transiciones fluidas de imágenes y llamada a la acción.
   - Navegación responsiva con menú móvil optimizado.
   - Presentación de áreas clínicas, horarios, convenios con obras sociales y prepagas (OSDE, Swiss Medical, Galeno, PAMI, etc.).
   - Acceso directo al portal y solicitud de turnos.
2. **Reserva de Turnos (`/turnos`):**
   - Formulario validado con Zod (DNI argentino de 7-9 dígitos, teléfono, horas de ayuno requeridas, tipo de estudio clínico).
3. **Portal de Acceso Unificado (`/login`):**
   - Acceso con credenciales o botones de acceso rápido para demostración (1-click).
4. **Paneles por Rol (RBAC):**
   - **Administrador (`/panel/admin`):** Métricas operativas en tiempo real, gestión de turnos y altas de personal.
   - **Profesional / Bioquímico (`/panel/profesional`):** Lista de extracciones del día, carga de resultados de análisis con rangos de referencia y validación de protocolos.
   - **Paciente (`/panel/paciente`):** Visualización de turnos programados, preparación previa en ayunas, descarga de informes de laboratorio en formato clínico.

---

## 🛠️ Instalación y Desarrollo Local

### Prerrequisitos
- Node.js >= 18
- npm >= 9

### Pasos

1. Clonar el repositorio y posicionarse en la carpeta:
   ```bash
   cd don_bosco_labs_front
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Variables de entorno:
   El proyecto utiliza una fuente única de verdad para las variables de entorno ubicada en la raíz del monorepo (`../.env`). Puedes basarte en el archivo de ejemplo:
   ```bash
   cp ../.env.example ../.env
   ```
   Variables clave para el frontend:
   ```env
   VITE_PORT=5173
   VITE_API_REST_URL=http://localhost:8080
   ```

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`.

---

## 📦 Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con Hot Module Replacement (HMR). |
| `npm run build` | Compila TypeScript (`tsc`) y genera el bundle optimizado en `dist/`. |
| `npm run preview` | Previsualiza localmente el build de producción en `http://localhost:5173`. |

---

## 🐳 Docker (Entorno de Producción Local)

El frontend incluye un `Dockerfile` optimizado basado en Node 18 Alpine que compila la aplicación y la sirve con `vite preview` (sin servidores Nginx intermedios):

```bash
# Construir la imagen
docker build -t don_bosco_labs_frontend .

# Ejecutar el contenedor
docker run -p 5173:5173 -e VITE_API_REST_URL=http://localhost:8080 don_bosco_labs_frontend
```

---

## 🌐 Despliegue en Producción Externa

- **Plataforma recomendada:** [Netlify](https://www.netlify.com/) o [Vercel](https://vercel.com/)
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Variables de entorno en el host:** `VITE_API_REST_URL` configurado con la URL pública de la API en producción.
