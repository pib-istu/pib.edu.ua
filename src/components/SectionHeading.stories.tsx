import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { SectionHeading } from './SectionHeading'

const meta = {
  component: SectionHeading,
  decorators: [withContent],
  args: { children: 'Метою діяльності юридичної клініки є:' },
} satisfies Meta<typeof SectionHeading>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
