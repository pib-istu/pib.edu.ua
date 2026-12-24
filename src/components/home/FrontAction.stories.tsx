import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontAction from './FrontAction'

const meta = {
  component: FrontAction,
} satisfies Meta<typeof FrontAction>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
