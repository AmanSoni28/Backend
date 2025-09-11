import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/api": "http://localhost:3000",   //append http://localhost:3000 befor '/api', now backend understand request comes from same origin ("http://localhost:3000")
    },
  },
  plugins: [react()],
})
