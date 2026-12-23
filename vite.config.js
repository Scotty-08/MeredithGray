import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The source lives in app/. The relative base lets the finished site work
// from any address, including GitHub Pages.
export default defineConfig({
  root: 'app',
  base: './',
  plugins: [react()],
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    // Steady file names, so each build replaces the last one.
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
})
