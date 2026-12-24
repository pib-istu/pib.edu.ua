import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import FrontTeaser from './FrontTeaser'

const meta = {
  component: FrontTeaser,
  decorators: [
    // The home page adds this stylesheet and positions the slider inside its header
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-black/assets/style.css?v1"
        />
        <div id="front_header">
          <div id="front_header_wrapper">
            <Story />
          </div>
        </div>
      </>
    ),
  ],
  parameters: {
    site: { clientScript: () => import('./FrontTeaser.client') },
    docs: { story: { height: '700px' } },
  },
} satisfies Meta<typeof FrontTeaser>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const frame = canvasElement.querySelector('.ice-main-wapper')
    const slides = Array.from(canvasElement.querySelectorAll('.ice-main-item'))
    const items = canvas
      .getAllByRole('listitem')
      .map((navItem, index) => ({ navItem, slide: slides[index] }))

    const [first, second] = items
    const last = items.at(-1)

    if (!first || !second || !last)
      throw new Error('The slider needs two slides')

    /** Slides move in and out of the frame, so only the shown one fills it */
    const findShownSlides = () => {
      const area = JSON.stringify(frame?.getBoundingClientRect())

      return slides.filter(
        (slide) => JSON.stringify(slide.getBoundingClientRect()) === area,
      )
    }

    const waitForSlide = ({ navItem, slide }: typeof first) =>
      waitFor(
        async () => {
          await expect(navItem).toHaveClass('active')
          await expect(findShownSlides()).toEqual([slide])
          await expect(slide).toBeVisible()
        },
        // The slider starts 2 seconds after its script loads, and slides change on their own every 8 seconds
        { timeout: 5_000 },
      )

    await waitForSlide(first)

    await userEvent.hover(second.navItem)
    await userEvent.click(second.navItem)
    await waitForSlide(second)

    // Both ends must cover the rounded frame corner even before the slide is selected.
    for (const { navItem } of [first, last]) {
      await userEvent.hover(navItem)
      await expect(second.navItem).toHaveClass('active')
      await expect(getComputedStyle(navItem, '::before').width).toBe(
        getComputedStyle(navItem).width,
      )
    }

    await userEvent.click(last.navItem)
    await waitForSlide(last)

    // Back to the first slide, so the story ends as it starts
    await userEvent.click(first.navItem)
    await waitForSlide(first)
  },
}
