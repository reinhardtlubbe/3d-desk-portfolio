import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // three.js alone is ~1 MB minified; it lives in the lazily loaded scene chunk, so the
    // default 500 kB warning is expected noise here.
    chunkSizeWarningLimit: 1500,
  },
})
