import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: `${root}index.html`,
        linktree: `${root}linktree/index.html` // aggiunto linktree senza react-router perchè github pages non lo supporta, ma solo siti statici
      }
    }
  }
})