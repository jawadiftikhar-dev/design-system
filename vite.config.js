import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE lets the GitHub Pages workflow build for /design-system/ while
// local development and Netlify keep serving from the root.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
