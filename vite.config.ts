import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Real pages: "/" (landing preview), "/proceso" (phase detail) and "/proyectos" (project library). No client router needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: { main: 'index.html', proceso: 'proceso.html', proyectos: 'proyectos.html' } } },
})
