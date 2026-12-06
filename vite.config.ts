import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import csp from './src/csp.json'

export default defineConfig({
  plugins: [react()],
  // `npm run preview` sends the same Content-Security-Policy as public/.htaccess,
  // so the production policy can be tested locally before deploying
  preview: { headers: { 'Content-Security-Policy': csp } },
})
