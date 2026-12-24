import { defineConfig } from 'vite'

import { photoPreviews } from '../vite/photoPreviews.ts'

export default defineConfig(({ command }) => ({
  // A build would copy all documents, and components need nothing from it
  publicDir: command === 'build' ? false : 'public',
  plugins: [photoPreviews()],
  resolve: { tsconfigPaths: true },
}))
