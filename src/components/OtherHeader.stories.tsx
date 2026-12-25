import type { Meta, StoryObj } from '@storybook/react-vite'

import { Open } from './HeaderPseudo.stories'
import { Open as OpenNav } from './Nav.stories'
import OtherHeader from './OtherHeader'

const meta = {
  component: OtherHeader,
  parameters: { site: { pathname: '/pib/about' } },
} satisfies Meta<typeof OtherHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** The current page is next to the hovered item */
export const OpenMenu: Story = {
  parameters: { site: { pathname: '/entrant/military' } },
  play: OpenNav.play,
}

export const OpenSchedule: Story = {
  parameters: Open.parameters,
  play: Open.play,
}
