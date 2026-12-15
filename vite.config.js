import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE lets a sub-path deployment override the base while local
// development and the custom domain at design-system.jawadiftikhar.com
// keep serving from the root.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
