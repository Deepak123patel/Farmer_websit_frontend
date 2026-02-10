// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration
export default defineConfig({
  plugins: [react()],
  base: './',          // assets ke liye relative path (important for deploy)
  server: {
    port: 3000,        // local dev server port
    open: true         // browser automatically open hoga
  },
  build: {
    outDir: 'dist',    // Vercel ke liye output directory
    sourcemap: true,   // debugging ke liye helpful
    minify: 'esbuild', // fast build optimization
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'] // vendor bundle split
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'      // shortcut import path (optional)
    }
  }
})