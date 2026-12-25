import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { PHOTOS } from '../../views/other/gallery/category/30-news-2013-09-02'
import GalleryLegacyStyles from '../GalleryLegacyStyles'
import { NewsPhotos } from './NewsPhotos'

const meta = {
  component: NewsPhotos,
  decorators: [
    withContent,
    // Astro adds it to `<head>`
    (Story) => (
      <>
        <GalleryLegacyStyles />
        <Story />
      </>
    ),
  ],
  args: { title: 'День знань 2013', photos: PHOTOS },
} satisfies Meta<typeof NewsPhotos>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
