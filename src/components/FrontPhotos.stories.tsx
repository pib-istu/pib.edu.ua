import type { Meta, StoryObj } from '@storybook/react-vite'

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
