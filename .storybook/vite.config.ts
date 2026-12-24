import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  // A build would copy all 1.3 GB. It gets only `staticDirs` from `main.ts`
  publicDir: command === 'build' ? false : 'public',
  resolve: { tsconfigPaths: true },
}))
