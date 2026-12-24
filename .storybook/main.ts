import type { StorybookConfig } from '@storybook/react-vite'

/** What components need from `public/`, without photos and documents, which take 1.3 GB */
const PUBLIC_FOLDERS = [
  'assets',
  'components',
  'images/hero',
  'images/opinions',
  'images/phocagallery/news_2016-06-07/thumbs',
  'media/system',
  'modules',
]

export default {
  stories: ['../src/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } },
  },
  core: { disableTelemetry: true },
  staticDirs: PUBLIC_FOLDERS.map((folder) => ({
    from: `../public/${folder}`,
    to: `/${folder}`,
  })),
} satisfies StorybookConfig
