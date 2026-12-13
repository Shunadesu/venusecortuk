import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Backend API base used for local dev proxy.
// Requests from the browser go to /api and /uploads on the Vite dev server,
// and are then proxied to this target, so the real BE domain is not exposed
// in frontend code during development.
const DEV_API_TARGET = 'https://venusecort.online';
// const DEV_API_TARGET = 'http://localhost:2802';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: DEV_API_TARGET,
        changeOrigin: true,
      },
      '/uploads': {
        target: DEV_API_TARGET,
        changeOrigin: true,
      },
    },
  },
});
