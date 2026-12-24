import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Gallery from './gallery'

const meta = {
  component: Gallery,
  decorators: [withPage],
  parameters: { site: { pathname: '/other/gallery' } },
} satisfies Meta<typeof Gallery>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
