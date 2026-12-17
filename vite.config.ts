import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT) || 5340, strictPort: true },
  preview: { port: Number(process.env.PORT) || 5341, strictPort: true },
})
