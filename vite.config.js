import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),       // biar React berfungsi di Vite
    tailwindcss(), // aktifkan TailwindCSS modern
  ],
})
