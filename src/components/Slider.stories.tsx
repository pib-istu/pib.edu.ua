import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { NEVER } from '../../.storybook/play'
import { Slider as SliderController } from './Slider.client'
import { Slide, Slider } from './Slider'

const meta = {
  component: Slider,
  decorators: [
    (Story) => (
      <div style={{ height: '100px' }}>
        <Story />
      </div>
    ),
  ],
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
    const frame = canvasElement.querySelector('[data-slider]')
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
