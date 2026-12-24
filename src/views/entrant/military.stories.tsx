import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Military from './military'

const meta = {
  component: Military,
  decorators: [withPage],
  parameters: { site: { pathname: '/entrant/military' } },
} satisfies Meta<typeof Military>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
