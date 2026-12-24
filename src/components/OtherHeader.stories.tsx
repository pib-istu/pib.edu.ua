import type { Meta, StoryObj } from '@storybook/react-vite'

import OtherHeader from './OtherHeader'

const meta = {
  component: OtherHeader,
  parameters: { site: { pathname: '/pib/about' } },
} satisfies Meta<typeof OtherHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
