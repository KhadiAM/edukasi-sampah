import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Di-host di GitHub Pages: https://khadiam.github.io/edukasi-sampah/
export default defineConfig({
  base: '/edukasi-sampah/',
  plugins: [react()],
})
