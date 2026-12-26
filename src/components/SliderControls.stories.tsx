import type { Meta, StoryObj } from '@storybook/react-vite'

import { SliderControls } from './SliderControls'

const meta = {
  component: SliderControls,
  args: {
    slideNames: ['Перший', 'Другий', 'Третій'],
    previousLabel: 'Попередній слайд',
    nextLabel: 'Наступний слайд',
  },
  globals: { viewport: { value: 'mobile1' } },
  // Only the mark of the script, which shows them. `Slider` has a story that uses them
  beforeEach: () => {
    document.documentElement.dataset.hasClientScript = ''

    return () => {
      delete document.documentElement.dataset.hasClientScript
    }
  },
} satisfies Meta<typeof SliderControls>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AtEnd: Story = { args: { isAtEnd: true } }
