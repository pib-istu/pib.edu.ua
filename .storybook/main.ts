import { readFileSync } from 'node:fs'
import type { StorybookConfig } from '@storybook/react-vite'

/** One small photo from each of the 30 albums */
const GALLERY_COVERS =
  readFileSync('src/views/other/gallery.tsx', 'utf8').match(
    /images\/phocagallery\/[^"]+/g,
  ) ?? []

/** What components need from `public/`, without photos and documents, which take 1.3 GB */
const PUBLIC_PATHS = [
  'assets',
  'components',
  'images/articles/military.jpg',
  'images/articles/military_loza.jpg',
  'images/hero',
  'images/opinions',
  'images/phocagallery/military/thumbs',
  'images/phocagallery/news_2013-09-02/thumbs',
  'images/phocagallery/news_2016-06-07/thumbs',
  'images/pib_rector_lsi.jpg',
  'media/system',
  'modules',
  ...GALLERY_COVERS,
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
  staticDirs: PUBLIC_PATHS.map((path) => ({
    from: `../public/${path}`,
    to: `/${path}`,
  })),
} satisfies StorybookConfig
