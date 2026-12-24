import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [react()],
  server: { port: 3000 },
  build: { assets: 'assets' },
  vite: {
    build: {
      // Inlined images would be repeated in every page, and file icons would add 16 KB to the bundle that all pages load
      assetsInlineLimit: (file) =>
        /\.(?:gif|jpe?g|png)$/i.test(file) ? false : undefined,
    },
  },
})
