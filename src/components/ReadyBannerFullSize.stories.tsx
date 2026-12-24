import type { Meta, StoryObj } from '@storybook/react-vite'

import ReadyBannerFullSize from './ReadyBannerFullSize'

const meta = {
  component: ReadyBannerFullSize,
  decorators: [
    (Story) => (
      <div id="other_main">
        <div className="wrapper">
          <div id="other_content">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof ReadyBannerFullSize>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
