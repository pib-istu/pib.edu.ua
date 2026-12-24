import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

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
    await userEvent.hover(canvas.getByRole('link', { name: /Диплом/i }))
  },
}

export const Focus: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /Диплом/i })
    const artwork = getComputedStyle(link, '::before')
    const arrow = getComputedStyle(link, '::after')

    await expect(artwork.opacity).toBe('0')
    link.focus()

    // At halfway, the original icon and its replacement must both be visible.
    const transitions = link.getAnimations({ subtree: true })

    for (const transition of transitions) {
      transition.pause()
      transition.currentTime = 75
    }

    await expect(Number(artwork.opacity)).toBeCloseTo(0.5, 1)
    await expect(arrow.opacity).toBe(artwork.opacity)
    for (const transition of transitions) transition.finish()
  },
}
