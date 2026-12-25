import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../.storybook/decorators'
import Pib from './pib'

const meta = {
  component: Pib,
  decorators: [withPage],
  parameters: { site: { pathname: '/pib' } },
} satisfies Meta<typeof Pib>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
