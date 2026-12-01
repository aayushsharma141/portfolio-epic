import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  envDir: '../../',
  plugins: [tailwindcss(), react()],
  server: {
    host: '0.0.0.0',
    port: 8081,
    strictPort: true,
    allowedHosts: ['.e2b.app'],
  },
  preview: {
    host: '0.0.0.0',
    port: 8081,
    strictPort: true,
    allowedHosts: ['.e2b.app'],
  },
});
