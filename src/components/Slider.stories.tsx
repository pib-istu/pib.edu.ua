import type { Meta, StoryObj } from '@storybook/react-vite'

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

/** Without the script, so slides scroll. `FrontTeaser` and `FrontOpinions` have stories with working sliders */
export const Default: Story = {}
