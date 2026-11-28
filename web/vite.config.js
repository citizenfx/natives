import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Relative base so the built app also works from a subpath (e.g. GitHub Pages).
  base: './',
  plugins: [vue()],
})
