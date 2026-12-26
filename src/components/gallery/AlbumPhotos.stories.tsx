import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent } from '../../../.storybook/decorators'
import { PHOTOS } from '../../views/other/gallery/category/30-news-2013-09-02'
import { AlbumPhotos } from './AlbumPhotos'
import styles from './AlbumPhotos.module.scss'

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
  play: async ({ canvas, canvasElement }) => {
    const getBox = (number: number) =>
      canvas
        .getByRole('link', { name: `День знань 2013, фото ${number}` })
        .getBoundingClientRect()
    const album = canvasElement
      .querySelector(`.${styles.root}`)
      ?.getBoundingClientRect()

    await expect(getBox(2).top).toBe(getBox(1).top)

    // The columns reach both edges, with the same space between columns and rows
    await expect(getBox(1).left).toBe(album?.left)
    await expect(getBox(2).right).toBe(album?.right)
    await expect(getBox(3).top - getBox(1).bottom).toBeCloseTo(
      getBox(2).left - getBox(1).right,
      0,
    )
  },
}
