import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { HighlightLink } from './HighlightLink'

const meta = {
  component: HighlightLink,
  decorators: [withContent],
  args: { href: 'mailto:info@pib.edu.ua', children: 'Написати листа' },
} satisfies Meta<typeof HighlightLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hovered: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
