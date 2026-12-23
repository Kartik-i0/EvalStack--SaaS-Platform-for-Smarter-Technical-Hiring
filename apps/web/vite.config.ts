import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const DEFAULT_WEB_PORT = 5173;
const DEFAULT_API_PROXY_TARGET = 'http://localhost:4000';

const webPort = Number(process.env.WEB_PORT ?? DEFAULT_WEB_PORT);
const apiProxyTarget =
  process.env.VITE_API_PROXY_TARGET ?? DEFAULT_API_PROXY_TARGET;

export default defineConfig({
  plugins: [react()],
  server: {
    port: webPort,
    proxy: {
      '/api': {
        target: apiProxyTarget,
        changeOrigin: true,
      },
    },
  },
});
