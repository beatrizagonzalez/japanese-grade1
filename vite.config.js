import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/japanese-grade1/',
  plugins: [react()],
})