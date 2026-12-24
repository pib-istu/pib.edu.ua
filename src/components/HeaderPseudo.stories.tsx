import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import HeaderPseudo from './HeaderPseudo'

const meta = {
  component: HeaderPseudo,
} satisfies Meta<typeof HeaderPseudo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Hover: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('link'))
  },
}
export const Focus: Story = {
  play: ({ canvas }) => canvas.getByRole('link').focus(),
}
export const Pressed: Story = {
  play: async ({ canvas }) => {
    await userEvent.pointer({
      target: canvas.getByRole('link'),
      keys: '[MouseLeft>]',
    })
  },
}
