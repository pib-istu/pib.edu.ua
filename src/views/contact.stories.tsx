import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../.storybook/decorators'
import Contact from './contact'

const meta = {
  component: Contact,
  decorators: [withPage],
  parameters: { site: { pathname: '/contact' } },
} satisfies Meta<typeof Contact>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
