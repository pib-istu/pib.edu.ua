import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import FrontOpinions from './FrontOpinions'

const meta = {
  component: FrontOpinions,
  decorators: [
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-white/assets/style.css?v1"
        />
        <Story />
      </>
    ),
  ],
  parameters: {
    site: { clientScript: () => import('./FrontOpinions.client') },
  },
} satisfies Meta<typeof FrontOpinions>

export default meta

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement }) => {
    const next = canvas.getByRole('button', { name: 'Наступний відгук' })
    const previous = canvas.getByRole('button', { name: 'Попередній відгук' })
    const frame = canvasElement.querySelector('.ice-main-wapper')
    const slides = canvasElement.querySelectorAll('.ice-main-item')
    const waitForSlide = (index: number) =>
      waitFor(
        async () => {
          await expect(slides[index]?.getBoundingClientRect().left).toBe(
            frame?.getBoundingClientRect().left,
          )
        },
        { timeout: 3000 },
      )

    await waitForSlide(0)
    await userEvent.hover(next)
    await userEvent.click(next)
    await waitForSlide(1)
    // IceTabs ignores clicks until the 700ms animation ends, even after the position rounds to zero.
    await new Promise((resolve) => setTimeout(resolve, 100))
    await userEvent.click(previous)
    await waitForSlide(0)
  },
}
