import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  // A build would copy all photos and documents, and components need nothing from it
  publicDir: command === 'build' ? false : 'public',
  resolve: { tsconfigPaths: true },
}))
