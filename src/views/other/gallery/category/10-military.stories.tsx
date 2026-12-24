import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../../../.storybook/decorators'
import GalleryCategory, { Head } from './10-military'

const meta = {
  component: GalleryCategory,
  decorators: [
    withPage,
    // Astro adds it to `<head>`
    (Story) => (
      <>
        <Head />
        <Story />
      </>
    ),
  ],
  parameters: { site: { pathname: '/other/gallery/category/10-military' } },
} satisfies Meta<typeof GalleryCategory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
