import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import ReadyBanner from './ReadyBanner'

const meta = {
  component: ReadyBanner,
  decorators: [withContent],
} satisfies Meta<typeof ReadyBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
