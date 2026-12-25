import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'

import { forceHover } from '../../../.storybook/play'
import { withWideContent } from '../../../.storybook/decorators'
import cover from '../../assets/gallery/30-news-2013-09-02/img_3524.jpg?square-preview'
import { AlbumCard } from './AlbumCard'

const meta = {
  component: AlbumCard,
  decorators: [withWideContent],
  args: {
    href: '/other/gallery/category/30-news-2013-09-02',
    title: 'День знань 2013',
    coverSrc: cover,
    photoCount: 12,
  },
} satisfies Meta<typeof AlbumCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const image = canvas.getByRole<HTMLImageElement>('presentation')

    // Without the plugin from `vite/photoPreviews.ts`, the original is there instead
    await waitFor(() => expect(image.naturalWidth).toBe(121))
  },
}

export const Hover: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('presentation')),
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  args: {
    title: 'Конференція 2016 «Актуальні проблеми розвитку сучасної науки»',
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link')

    await expect(link).toHaveAccessibleName(/Конференція.*\(12\)/)
    await expect(link.scrollWidth).toBeLessThanOrEqual(link.clientWidth)
  },
}
