import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import News from './news'

const meta = {
  component: News,
  decorators: [withPage],
  parameters: { site: { pathname: '/home/news' } },
} satisfies Meta<typeof News>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
