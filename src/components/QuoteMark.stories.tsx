import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { QuoteMark } from './QuoteMark'

const meta = {
  component: QuoteMark,
  decorators: [withContent],
} satisfies Meta<typeof QuoteMark>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
