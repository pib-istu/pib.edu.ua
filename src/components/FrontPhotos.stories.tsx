import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontPhotos from './FrontPhotos'

const meta = {
  component: FrontPhotos,
  decorators: [
    // As on the home page
    (Story) => (
      <div id="front_news">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FrontPhotos>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
