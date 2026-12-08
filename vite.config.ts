import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const base = process.env.VITE_BASE_PATH || '/jamsdevlocal-demos/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
