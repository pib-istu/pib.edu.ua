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

export const Default: Story = {}
