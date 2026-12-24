import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

import { photoPreviews } from './vite/photoPreviews.ts'

export default defineConfig({
  test: {
    projects: [
      {
        resolve: { tsconfigPaths: true },
        test: {
          name: 'unit',
          // It would read every photo of the gallery as text, 1 GB twice, because a test imports all views
          fsModuleCache: false,
          include: ['{eslint,scripts,src,stylelint,vite}/**/*.test.{ts,tsx}'],
          unstubGlobals: true,
          restoreMocks: true,
        },
      },
      {
        resolve: { tsconfigPaths: true },
        // Storybook's plugin doesn't load `.storybook/vite.config.ts`
        plugins: [photoPreviews(), storybookTest({ configDir: '.storybook' })],
        test: {
          name: 'storybook',
          // Several steps of a `play` function can each wait for up to 10 seconds
          testTimeout: 60_000,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({
              launchOptions: {
                // Only the local server is reachable, so tests can't start to depend on outside services
                args: [
                  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost',
                ],
              },
            }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
