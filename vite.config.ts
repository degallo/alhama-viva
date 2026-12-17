import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El nombre del repositorio en GitHub Pages: https://degallo.github.io/alhama-viva/
export default defineConfig({
  base: '/alhama-viva/',
  plugins: [react()],
});
