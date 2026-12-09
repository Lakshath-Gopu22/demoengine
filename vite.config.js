import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        salon: resolve(__dirname, 'salon/index.html'),
        bridal: resolve(__dirname, 'bridal/index.html'),
        dental: resolve(__dirname, 'dental/index.html'),
        interiors: resolve(__dirname, 'interiors/index.html'),
      },
    },
  },
});
