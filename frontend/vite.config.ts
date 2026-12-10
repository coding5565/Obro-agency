import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Ishlab chiqishda /api so'rovlari Django'ga (8000-port) o'tadi: cookie bir domenda qoladi.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pastki qismdagi © yil: build paytida bir marta olinadi (tayyor HTML va brauzer bir xil ko'radi).
  define: { __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())) },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
