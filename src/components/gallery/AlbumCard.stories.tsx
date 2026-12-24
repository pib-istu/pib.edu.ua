import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../../.storybook/decorators'
import cover from '../../assets/gallery/30-news-2013-09-02/small/img_3524.jpg?url'
import GalleryLegacyStyles from '../GalleryLegacyStyles'
import { AlbumCard } from './AlbumCard'

const meta = {
  component: AlbumCard,
  decorators: [
    withWideContent, // Astro adds it to `<head>`
    (Story) => (
      <>
        <GalleryLegacyStyles />
        <Story />
      </>
    ),
  ],
  args: {
    href: '/other/gallery/category/30-news-2013-09-02',
    title: 'День знань 2013',
    coverSrc: cover,
    photoCount: 12,
  },
} satisfies Meta<typeof AlbumCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
