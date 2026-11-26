/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_REST_URL: string
  readonly VITE_PORT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'swiper/css'
declare module 'swiper/css/*'
