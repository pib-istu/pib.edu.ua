import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  // A build would copy all photos and documents. It gets only `staticDirs` from `main.ts`
  publicDir: command === 'build' ? false : 'public',
  resolve: { tsconfigPaths: true },
}))
