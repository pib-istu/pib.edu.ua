import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent, withWideContent } from '../../.storybook/decorators'
import ReadyBanner from './ReadyBanner'

const meta = {
  component: ReadyBanner,
} satisfies Meta<typeof ReadyBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { decorators: [withContent] }

export const FullSize: Story = {
  args: { isFullSize: true },
  decorators: [withWideContent],
}
