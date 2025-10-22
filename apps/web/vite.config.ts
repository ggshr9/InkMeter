import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@inkmeter/schemas': path.resolve(__dirname, '../../packages/schemas/src'),
      '@inkmeter/clients': path.resolve(__dirname, '../../packages/clients/src'),
      '@inkmeter/design-tokens': path.resolve(__dirname, '../../packages/design-tokens'),
      '@inkmeter/rubrics': path.resolve(__dirname, '../../packages/rubrics'),
      '@inkmeter/prompts': path.resolve(__dirname, '../../packages/prompts'),
      '@inkmeter/samples': path.resolve(__dirname, '../../samples')
    }
  },
  server: {
    port: 5173
  }
})
