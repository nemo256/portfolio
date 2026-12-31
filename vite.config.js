import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/nemo-portfolio/',
  plugins: [react()],
})
