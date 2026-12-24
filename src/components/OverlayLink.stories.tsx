import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { OverlayLink } from './OverlayLink'

const meta = {
  component: OverlayLink,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
  args: { href: '/contact', title: 'Є запитання?' },
} satisfies Meta<typeof OverlayLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDescription: Story = {
  args: { description: 'Зв’яжіться з нами' },
}

export const Hovered: Story = {
  ...WithDescription,
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
