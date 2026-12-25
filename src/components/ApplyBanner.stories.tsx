import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent, withWideContent } from '../../.storybook/decorators'
import { ApplyBanner } from './ApplyBanner'

const meta = {
  component: ApplyBanner,
} satisfies Meta<typeof ApplyBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { decorators: [withContent] }

export const FullSize: Story = {
  args: { isFullSize: true },
  decorators: [withWideContent],
}
