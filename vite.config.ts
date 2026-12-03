import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom', '@cloistr/auth'],
  },
  server: {
    port: 3000,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  test: {
    environment: 'jsdom',
    globals: true,
    // Full runtime config (hosts under .invalid) before each file and test:
    // collab-common and @cloistr/ui (0.51) fail closed without /config.js.
    setupFiles: ['@cloistr/collab-common/testing/setup'],
  },
})