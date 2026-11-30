import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Flat structure (no folders) so it survives GitHub web uploads.
//   /             -> index.html        (Page 1: opt-in)
//   /price-guide  -> price-guide.html  (Page 2: guide prices + calendar)
export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        priceGuide: resolve(import.meta.dirname, 'price-guide.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
