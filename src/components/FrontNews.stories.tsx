import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontNews from './FrontNews'

const meta = {
  component: FrontNews,
  decorators: [
    // As on the home page
    (Story) => (
      <div id="front_news">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FrontNews>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
