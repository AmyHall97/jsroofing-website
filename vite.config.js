import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Two static pages:
//   /              -> index.html            (Page 1: opt-in)
//   /price-guide   -> price-guide/index.html (Page 2: guide prices + calendar)
export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        priceGuide: resolve(import.meta.dirname, 'price-guide/index.html'),
      },
    },
  },
})
