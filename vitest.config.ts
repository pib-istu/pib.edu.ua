import { join } from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

import { ScreenshotsReporter } from './.storybook/ScreenshotsReporter.ts'
import { photoPreviews } from './vite/photoPreviews.ts'

export default defineConfig(({ mode }) => ({
  test: {
    ...(mode === 'screenshots' && {
      reporters: ['default', new ScreenshotsReporter()],
    }),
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
          // `npm run screenshots:*`
          setupFiles: mode === 'screenshots' ? '.storybook/screenshots.ts' : [],
          // Storybook forbids it by default, and screenshots are files
          api: { allowWrite: mode === 'screenshots' },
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
            expect: {
              toMatchScreenshot: {
                // Every pixel counts, because both sides come from the same machine
                comparatorName: 'pixelmatch',
                comparatorOptions: {
                  // On a busy computer a pixel can be one step of 255 lighter. Two steps already count
                  threshold: 0.005,
                  includeAA: true,
                  allowedMismatchedPixels: 0,
                },
                resolveScreenshotPath: ({
                  root,
                  testFileDirectory,
                  testFileName,
                  arg,
                  ext,
                }) =>
                  join(
                    root,
                    '.screenshots/reference',
                    testFileDirectory,
                    testFileName,
                    `${arg}${ext}`,
                  ),
                resolveDiffPath: ({
                  root,
                  testFileDirectory,
                  testFileName,
                  arg,
                  ext,
                }) =>
                  join(
                    root,
                    '.screenshots/changed',
                    testFileDirectory,
                    testFileName,
                    `${arg}${ext}`,
                  ),
              },
            },
          },
        },
      },
    ],
  },
}))
