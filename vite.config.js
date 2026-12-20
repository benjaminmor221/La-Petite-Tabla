import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Para GitHub Pages en un repositorio (https://usuario.github.io/repo/)
// ejecuta: VITE_BASE=/repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
