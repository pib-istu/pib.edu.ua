import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontNews from './FrontNews'

const meta = {
  component: FrontNews,
} satisfies Meta<typeof FrontNews>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
