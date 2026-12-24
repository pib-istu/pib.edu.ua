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

export const Default: Story = {
  parameters: {
    // @todo Global styles depend on `h3`. Use the next heading level when the page has its own styles, then remove
    a11y: {
      config: { rules: [{ id: 'heading-order', enabled: false }] },
    },
  },
}
