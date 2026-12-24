import type { Meta, StoryObj } from '@storybook/react-vite'

import { HomeActions } from './HomeActions'

const meta = {
  component: HomeActions,
} satisfies Meta<typeof HomeActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
