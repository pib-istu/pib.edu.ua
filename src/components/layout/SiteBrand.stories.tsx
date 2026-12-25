import type { Meta, StoryObj } from '@storybook/react-vite'

import { withHeader } from '../../../.storybook/decorators'
import { SiteBrand } from './SiteBrand'

const meta = {
  component: SiteBrand,
  decorators: [withHeader],
} satisfies Meta<typeof SiteBrand>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
