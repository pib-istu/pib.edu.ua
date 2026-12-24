import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { PageHeader } from './PageHeader'

const meta = {
  component: PageHeader,
  decorators: [withContent],
  args: { children: 'Спеціальності' },
} satisfies Meta<typeof PageHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
