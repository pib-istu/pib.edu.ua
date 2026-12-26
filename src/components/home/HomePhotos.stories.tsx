import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../../.storybook/play'
import homeStyles from '../../views/index.module.scss'
import { HomePhotos } from './HomePhotos'

const meta = {
  component: HomePhotos,
  decorators: [
    // As on the home page
    (Story) => (
      <div className={homeStyles.news}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HomePhotos>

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

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}
