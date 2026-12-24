import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import ReadyBanner2 from './ReadyBanner2'

const meta = {
  component: ReadyBanner2,
  decorators: [withContent],
} satisfies Meta<typeof ReadyBanner2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
