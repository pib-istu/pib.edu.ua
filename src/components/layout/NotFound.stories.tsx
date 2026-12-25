import type { Meta, StoryObj } from '@storybook/react-vite'

import { NotFound } from './NotFound'

const meta = {
  component: NotFound,
  parameters: { docs: { story: { height: '600px' } } },
} satisfies Meta<typeof NotFound>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
