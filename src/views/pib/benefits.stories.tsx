import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Benefits from './benefits'

const meta = {
  component: Benefits,
  decorators: [withPage],
  parameters: { site: { pathname: '/pib/benefits' } },
} satisfies Meta<typeof Benefits>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
