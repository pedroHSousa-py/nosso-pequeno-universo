import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permite publicar a pasta dist em qualquer endereço
// (GitHub Pages, Netlify, Vercel, Cloudflare Pages) sem ajustes extras.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: true, port: 5173 },
})
