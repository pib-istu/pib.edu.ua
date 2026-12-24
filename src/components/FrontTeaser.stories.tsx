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
          href="/modules/mod_icetabs/themes/default-black/assets/style.css"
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

/** Slides move in and out of the frame, so only the shown one is aligned with it */
const findShownTitle = (canvasElement: HTMLElement) => {
  const frame = canvasElement.querySelector('.ice-main-wapper')
  const slides = Array.from(canvasElement.querySelectorAll('.ice-main-item'))
  const shownSlide = slides.find(
    (slide) =>
      slide.getBoundingClientRect().top === frame?.getBoundingClientRect().top,
  )

  return shownSlide?.querySelector('h3')?.textContent
}

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const getNavItem = (name: string) =>
      canvas.getByRole('heading', { level: 4, name })

    const waitForSlide = (name: string) =>
      waitFor(
        async () => {
          await expect(getNavItem(name).closest('li')).toHaveClass('active')
          await expect(findShownTitle(canvasElement)).toBe(name)
        },
        // The slider starts 2 seconds after its script loads, and slides change on their own every 8 seconds
        { timeout: 5_000 },
      )

    await waitForSlide('Вступ 2025')

    await userEvent.click(getNavItem('6 кроків для вступу'))
    await waitForSlide('6 кроків для вступу')

    // Back to the first slide, so the story ends as it starts
    await userEvent.click(getNavItem('Вступ 2025'))
    await waitForSlide('Вступ 2025')
  },
}
