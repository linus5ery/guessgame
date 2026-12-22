import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    formatting: 'minify',
    includedRoutes: () => [
      '/',
      '/guess-translate-word/',
      '/guess-better-food/',
      '/guess-better-animal/',
      '/privacy-policy/',
      '/terms-and-conditions/',
    ],
  },
})
