import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { PHOTOS } from '../../views/other/gallery/category/30-news-2013-09-02'
import { AlbumPhotos } from './AlbumPhotos'

const meta = {
  component: AlbumPhotos,
  decorators: [withContent],
  args: { title: 'День знань 2013', photos: PHOTOS },
} satisfies Meta<typeof AlbumPhotos>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
