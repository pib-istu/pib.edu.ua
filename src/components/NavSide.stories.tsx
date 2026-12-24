import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import NavSide from './NavSide'

const meta = {
  component: NavSide,
  decorators: [
    (Story) => (
      <div id="other_main">
        <div className="wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: { site: { pathname: '/home/news' } },
} satisfies Meta<typeof NavSide>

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

export const ActiveHover: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('link', { current: 'page' }))
  },
}
export const ActiveFocus: Story = {
  play: ({ canvas }) => canvas.getByRole('link', { current: 'page' }).focus(),
}
