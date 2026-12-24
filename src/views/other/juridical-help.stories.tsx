import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import JuridicalHelp from './juridical-help'

const meta = {
  component: JuridicalHelp,
  decorators: [withPage],
  parameters: { site: { pathname: '/other/juridical-help' } },
} satisfies Meta<typeof JuridicalHelp>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    // @todo Global styles depend on `h4`. Use the next heading level when the page has its own styles, then remove
    a11y: {
      config: { rules: [{ id: 'heading-order', enabled: false }] },
    },
  },
}
