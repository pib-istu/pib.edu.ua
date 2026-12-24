import type { Meta, StoryObj } from '@storybook/react-vite'

import homeStyles from '../../views/index.module.scss'
import { HomeNews } from './HomeNews'

const meta = {
  component: HomeNews,
  decorators: [
    // As on the home page
    (Story) => (
      <div className={homeStyles.news}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HomeNews>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
