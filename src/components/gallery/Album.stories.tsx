import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import { PHOTOS as KNOWLEDGE_DAY_PHOTOS } from '../../views/other/gallery/category/30-news-2013-09-02'
import { PHOTOS as FOOTBALL_PHOTOS } from '../../views/other/gallery/category/32-news-2016-06-07'
import { Album } from './Album'

const meta = {
  component: Album,
  decorators: [withPage],
} satisfies Meta<typeof Album>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'День знань 2013',
    photos: KNOWLEDGE_DAY_PHOTOS,
  },
}

export const OwnPhotoTitle: Story = {
  args: {
    title: 'Чемпіонат з міні-футболу 2016',
    photoTitle:
      'Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016',
    photos: FOOTBALL_PHOTOS,
  },
}
