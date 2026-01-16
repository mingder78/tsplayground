import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   server: {
    host: true, // useful if accessing from other devices
    watch: {
      // enable polling if file changes are not picked up
      usePolling: true,
      interval: 100
    },
    // optionally tune HMR if you're behind a proxy or using a different port
    // hmr: { host: 'localhost', port: 5173 }
  }
})
