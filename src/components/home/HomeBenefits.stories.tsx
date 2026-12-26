import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { forceHover } from '../../../.storybook/play'
import { HomeBenefits } from './HomeBenefits'
import styles from './HomeBenefits.module.scss'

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

/** Three columns with the icons above the texts */
export const Tablet: Story = {
  parameters: {
    viewport: {
      options: {
        tablet: {
          name: 'Tablet',
          styles: { width: '600px', height: '800px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'tablet' } },
  play: async ({ canvas, canvasElement }) => {
    const boxes = canvas
      .getAllByRole('link')
      .map((link) => link.getBoundingClientRect())
    const [first, second, third] = boxes

    if (!first || !second || !third) throw new Error('Missing benefits')

    await expect(second.top).toBe(first.top)
    await expect(third.top).toBe(first.top)
    await expect(second.left).toBeGreaterThanOrEqual(first.right)
    await expect(third.left).toBeGreaterThanOrEqual(second.right)

    // The longest title fits into its column
    for (const title of canvasElement.querySelectorAll(`.${styles.title}`)) {
      await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth)
    }
  },
}
