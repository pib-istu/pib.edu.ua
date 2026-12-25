import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { ApplyButton } from './ApplyButton'

const meta = {
  component: ApplyButton,
  decorators: [withContent],
} satisfies Meta<typeof ApplyButton>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hovered: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
