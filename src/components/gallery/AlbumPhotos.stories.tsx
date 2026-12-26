import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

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

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const getTop = (number: number) =>
      canvas
        .getByRole('link', { name: `День знань 2013, фото ${number}` })
        .getBoundingClientRect().top

    await expect(getTop(2)).toBe(getTop(1))
    await expect(getTop(3)).toBeGreaterThan(getTop(1))
  },
}
