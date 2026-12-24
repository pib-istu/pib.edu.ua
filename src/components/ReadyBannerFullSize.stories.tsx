import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../.storybook/decorators'
import ReadyBannerFullSize from './ReadyBannerFullSize'

const meta = {
  component: ReadyBannerFullSize,
  decorators: [withWideContent],
} satisfies Meta<typeof ReadyBannerFullSize>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
