import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'

import { NEVER, waitUntilShown } from '../../.storybook/play'
import { Slider as SliderController } from './Slider.client'
import { Slide, Slider } from './Slider'

const meta = {
  component: Slider,
  args: {
    children: ['Перший', 'Другий', 'Третій'].map((text) => (
      <Slide key={text}>
        <a href="/pib/about">{text}</a>
      </Slide>
    )),
  },
} satisfies Meta<typeof Slider>

export default meta

type Story = StoryObj<typeof meta>

/** Without the script, so slides scroll. `HomeTeaserSlider` and `HomeOpinions` have stories with working sliders */
export const Default: Story = {}

export const Started: Story = {
  play: async ({ canvasElement, canvas }) => {
    const controller = new SliderController(canvasElement, {
      intervalMs: NEVER,
      nextFrom: 'left',
      easing: 'linear',
    })
    const frame = canvasElement.querySelector('[data-slider-frame]')
    const first = canvas.getByRole('link', { name: 'Перший' })

    // Scrolling to a hidden slide would leave the frame empty.
    frame?.scrollTo({ left: 100, behavior: 'instant' })
    await expect(frame?.scrollLeft).toBe(0)
    await expect(first.getBoundingClientRect().left).toBe(
      frame?.getBoundingClientRect().left,
    )
    await expect(controller.index).toBe(0)
  },
}

/** Visitors scroll slides, and the script follows them */
export const Phone: Story = {
  args: {
    children: [100, 200, 150].map((height, index) => (
      <Slide key={height}>
        <a href="/pib/about" style={{ display: 'block', height }}>
          {index + 1}
        </a>
      </Slide>
    )),
  },
  globals: { viewport: { value: 'mobile1' } },
  beforeEach: () => () => {
    delete document.documentElement.dataset.hasClientScript
  },
  play: async ({ canvasElement, canvas }) => {
    const frame = canvasElement.querySelector('[data-slider-frame]')

    // As high as the first slide from the beginning, so the page doesn't jump when the script starts
    await expect(frame?.clientHeight).toBe(100)

    // Without the script, as high as the highest one after a while
    frame
      ?.getAnimations({ subtree: true })
      .forEach((animation) => animation.finish())
    await expect(frame?.clientHeight).toBe(200)

    const controller = new SliderController(canvasElement, {
      intervalMs: NEVER,
      nextFrom: 'left',
      easing: 'linear',
    })

    document.documentElement.dataset.hasClientScript = ''

    const waitForSlide = async (index: number, height: number) => {
      await waitUntilShown(canvas.getByRole('link', { name: `${index + 1}` }))
      await waitFor(() => expect(frame?.clientHeight).toBe(height))
      await expect(controller.index).toBe(index)
    }

    await waitForSlide(0, 100)

    // Less than a whole slide, so the browser goes on to its edge
    frame?.scrollBy({ left: frame.clientWidth * 0.7, behavior: 'smooth' })
    await waitForSlide(1, 200)

    controller.next()
    await waitForSlide(2, 150)

    // Back over the second slide
    controller.next()
    await waitForSlide(0, 100)
  },
}
