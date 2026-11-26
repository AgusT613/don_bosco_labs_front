# Guía de Agentes Inteligentes — Frontend (`don_bosco_labs_front`)

Este documento define la arquitectura, convenciones técnicas, estándares de código y reglas operativas para agentes de IA y asistentes autónomos que trabajen en este repositorio.

---

## 1. Misión y Alcance del Proyecto

`don_bosco_labs_front` es la aplicación cliente del Laboratorio Clínico Don Bosco Labs. Proporciona una interfaz web pública y paneles de control basados en roles (RBAC) para Pacientes, Profesionales Bioquímicos y Administradores.

- **Idioma principal:** Español de Argentina (localización de textos, mensajes de error, obras sociales argentinas, formato de DNI, teléfono y fechas).
- **Enfoque de diseño:** Mobile-first, responsive, limpio y accesible para pacientes y personal de salud.

---

## 2. Stack Tecnológico

- **Framework:** React 18 (Strict Mode).
- **Lenguaje:** TypeScript (`strict: true`, no `any` implícitos).
- **Bundler:** Vite.
- **Estilos:** Tailwind CSS con clases semánticas y utilitarias. Los breakpoints responsivos deben configurarse dentro de `theme.extend.screens` para no sobreescribir los predeterminados de Tailwind.
- **Iconografía:** `lucide-react` únicamente (no utilizar `react-icons`).
- **Formularios:** `react-hook-form` + `@hookform/resolvers` + `zod`.
- **Rutas:** `react-router-dom` v6.
- **Servidor:** Vite preview en producción local; NO usar Nginx.

---

## 3. Estructura de Directorios

```
don_bosco_labs_front/
├── src/
│   ├── assets/              # Imágenes, logos y recursos estáticos
│   ├── components/
│   │   ├── Auth/            # Login, demo-login y selección de roles
│   │   ├── Common/          # Navbar, Footer, botones y elementos compartidos
│   │   ├── Home/            # Hero, About, Timeline, servicios clínicos
│   │   ├── Panel/           # Vistas de Admin, Profesional y Paciente, guards RBAC
│   │   └── Turnos/          # Formularios de solicitud y confirmación de turnos
│   ├── schemas/             # Esquemas de validación con Zod en español argentino
│   ├── types/               # Definiciones e interfaces de TypeScript
│   ├── App.tsx              # Árbol de rutas principal
│   └── main.tsx             # Punto de entrada de React
├── .env.example             # Plantilla de variables de entorno
├── Dockerfile               # Contenedor Node 18 Alpine (build + vite preview)
├── tailwind.config.js       # Configuración de Tailwind CSS
└── tsconfig.json            # Configuración de TypeScript
```

---

## 4. Convenciones de Desarrollo para Agentes

### TypeScript y Tipado
- **Cero errores de compilación:** Todo cambio debe verificar que `npm run build` o `node ./node_modules/typescript/lib/tsc.js --noEmit` finalice con código 0.
- Centralizar interfaces y tipos reutilizables en `src/types/index.ts`.
- Tipar explícitamente props de componentes (`React.FC<Props>` o destructuración con interfaz).

### Formularios y Validaciones
- Todos los formularios nuevos o modificados deben implementarse mediante `react-hook-form` y esquemas de `zod` ubicados en `src/schemas/validationSchemas.ts`.
- Validar formato de DNI argentino (7 a 9 dígitos numéricos).
- Mensajes de validación claros y empáticos en español argentino (ej. *"Ingresá un correo electrónico válido"*, *"El DNI debe contener solo números"*).

### Estilos y Diseño Responsivo
- Mantener la paleta de colores corporativa: azules clínicos (`blue-600`, `blue-700`), fondos limpios (`slate-50`, `slate-100`) y textos contrastados (`slate-800`, `slate-900`).
- No aplicar fondos transparentes en menús desplegables de navegación móvil; usar fondos opacos sólidos (`bg-white` o `bg-slate-900/95` con backdrop blur).
- Garantizar que tablas de datos y paneles de resultados cuenten con contenedor de desbordamiento horizontal (`overflow-x-auto`) en pantallas pequeñas.

### Variables de Entorno (`.env`)
- **Regla de oro:** La fuente única de verdad reside en el archivo `.env` en la raíz del monorepo (`../.env`).
- `don_bosco_labs_front/.env` es un enlace simbólico (o consume `envDir: '../'`).
- Cualquier nueva variable debe agregarse con prefijo `VITE_` e incluirse en `.env.example`.

### Convención de Commits
- Mantener commits pequeños, atómicos y progresivos.
- Mensajes breves en inglés o español siguiendo conventional commits (ej. `feat(auth): add remember-me toggle` o `fix(nav): correct mobile background opacity`).
- **NO** incluir descripciones extensas ni commits masivos que agrupen múltiples áreas desconectadas.
