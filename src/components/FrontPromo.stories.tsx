import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import FrontPromo from './FrontPromo'

const meta = {
  component: FrontPromo,
  decorators: [
    (Story) => (
      <div style={{ paddingTop: 65 }}>
        <div id="front_main_wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof FrontPromo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getAllByRole('link')[1]

    if (!link) throw new Error('Second link missing')

    await userEvent.hover(link)
  },
}
export const Focus: Story = {
  play: ({ canvas }) => canvas.getAllByRole('link')[1]?.focus(),
}
