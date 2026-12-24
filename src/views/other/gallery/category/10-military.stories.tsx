import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../../../.storybook/decorators'
import GalleryCategory from './10-military'

const meta = {
  component: GalleryCategory,
  decorators: [withPage],
  parameters: { site: { pathname: '/other/gallery/category/10-military' } },
} satisfies Meta<typeof GalleryCategory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
