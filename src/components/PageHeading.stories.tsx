import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { PageHeading } from './PageHeading'

const meta = {
  component: PageHeading,
  decorators: [withContent],
  args: { children: 'Спеціальності' },
} satisfies Meta<typeof PageHeading>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
