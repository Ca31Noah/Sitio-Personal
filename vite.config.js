import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve el sitio bajo /<repo>/, así que el build necesita ese base.
// En dev se mantiene "/" para no romper las rutas locales.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/Sitio-Personal/' : '/',
}))
