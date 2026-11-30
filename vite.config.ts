/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://johannn07.github.io/My-Portfolio/ (GitHub Pages project site).
export default defineConfig({
  base: '/My-Portfolio/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    // Vitest serves from '/', so mirror the deploy base for asset() tests.
    env: { BASE_URL: '/My-Portfolio/' },
  },
})
