import type { Meta, StoryObj } from '@storybook/react-vite'

import homeStyles from '../../views/index.module.scss'
import FrontNews from './FrontNews'

const meta = {
  component: FrontNews,
  decorators: [
    // As on the home page
    (Story) => (
      <div className={homeStyles.news}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FrontNews>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
