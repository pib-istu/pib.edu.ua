import type { Meta, StoryObj } from '@storybook/react-vite'

import { withHeader } from '../../../.storybook/decorators'
import Header from './Header'

const meta = {
  component: Header,
  decorators: [withHeader],
} satisfies Meta<typeof Header>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
