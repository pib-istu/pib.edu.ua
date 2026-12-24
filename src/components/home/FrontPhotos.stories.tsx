import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../../.storybook/play'
import homeStyles from '../../views/index.module.scss'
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
    forceHover(canvas.getByRole('link', { name: /фото 1$/ }))
  },
}
export const Focus: Story = {
  play: ({ canvas }) => canvas.getByRole('link', { name: /фото 1$/ }).focus(),
}
