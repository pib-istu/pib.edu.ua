import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Faq from './faq'

const meta = {
  component: Faq,
  decorators: [withPage],
  parameters: { site: { pathname: '/entrant/faq' } },
} satisfies Meta<typeof Faq>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
