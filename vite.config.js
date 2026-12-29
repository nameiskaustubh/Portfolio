// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei']
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return undefined;
          if (/\/node_modules\/(react|react-dom|react-router|react-router-dom)\//.test(id)) return 'framework-vendor';
          if (/\/node_modules\/(framer-motion|gsap|lenis)\//.test(id)) return 'motion-vendor';
          if (/\/node_modules\/(three|@react-three|three-stdlib)\//.test(id)) return 'scene-vendor';
          return undefined;
        },
      },
    },
  },
})
