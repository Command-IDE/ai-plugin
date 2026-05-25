import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@cmdide/plugin-sdk': path.resolve(__dirname, '../plugin-sdk/index.ts'),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'index.tsx'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: [],
    },
    outDir: 'dist',
    minify: true,
  },
})
