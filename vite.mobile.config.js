import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(process.cwd(), 'mobile'),
  base: './',
  server: {
    proxy: {
      '/api': {
        target: 'https://sendlyy.net',
        changeOrigin: true,
        ws: true,
      },
    },
  },
  build: {
    outDir: resolve(process.cwd(), 'mobile-dist'),
    emptyOutDir: true,
    target: 'es2022',
  },
});
