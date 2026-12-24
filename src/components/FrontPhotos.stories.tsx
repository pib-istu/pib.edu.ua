import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../.storybook/play'
import homeStyles from '../views/index.module.scss'
import FrontPhotos from './FrontPhotos'

const meta = {
  component: FrontPhotos,
  decorators: [
    // As on the home page
    (Story) => (
      <div className={homeStyles.news}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FrontPhotos>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) => {
    const link = canvas.getAllByRole('link')[1]

    if (!link) throw new Error('Second link missing')

    forceHover(link)
  },
}
export const Focus: Story = {
  play: ({ canvas }) => canvas.getAllByRole('link')[1]?.focus(),
}
