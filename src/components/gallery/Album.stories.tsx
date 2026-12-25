import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import { PHOTOS as KNOWLEDGE_DAY_PHOTOS } from '../../views/other/gallery/category/30-news-2013-09-02'
import { PHOTOS as FOOTBALL_PHOTOS } from '../../views/other/gallery/category/32-news-2016-06-07'
import GalleryLegacyStyles from '../GalleryLegacyStyles'
import { Album } from './Album'

const meta = {
  component: Album,
  decorators: [
    withPage,
    // Astro adds it to `<head>`
    (Story) => (
      <>
        <GalleryLegacyStyles />
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof Album>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: '30-news-2013-09-02',
    title: 'День знань 2013',
    photos: KNOWLEDGE_DAY_PHOTOS,
  },
}

export const OwnPhotoTitleAndFormToken: Story = {
  args: {
    id: '32-news-2016-06-07',
    title: 'Чемпіонат з міні-футболу 2016',
    photoTitle:
      'Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016',
    photos: FOOTBALL_PHOTOS,
    formToken: '5588bcc7f3b216ce32c2e6ed3808a272',
  },
}
