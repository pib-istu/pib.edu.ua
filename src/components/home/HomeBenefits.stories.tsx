import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { forceHover } from '../../../.storybook/play'
import { HomeBenefits } from './HomeBenefits'

const meta = {
  component: HomeBenefits,
  decorators: [
    (Story) => (
      <div
        style={{
          position: 'relative',
          width: 'min(975px, 100%)',
          top: 65,
          height: 244,
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HomeBenefits>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) => {
    forceHover(canvas.getByRole('link', { name: /Диплом/i }))
  },
}

export const Focus: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /Диплом/i })
    const artwork = getComputedStyle(link, '::before')
    const arrow = getComputedStyle(link, '::after')

    await expect(artwork.opacity).toBe('0')
    link.focus()

    // Halfway through the fade the icon still shows through the panel.
    const transitions = link.getAnimations({ subtree: true })

    for (const transition of transitions) {
      transition.pause()
      const duration = transition.effect?.getComputedTiming().activeDuration

      if (typeof duration === 'number') transition.currentTime = duration / 2
    }

    await expect(Number(artwork.opacity)).toBeGreaterThan(0)
    await expect(Number(artwork.opacity)).toBeLessThan(1)
    await expect(arrow.opacity).toBe(artwork.opacity)
    for (const transition of transitions) transition.finish()
  },
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}
