import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Reviews from './reviews'

const meta = {
  component: Reviews,
  decorators: [withPage],
  parameters: { site: { pathname: '/home/reviews' } },
} satisfies Meta<typeof Reviews>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
