import type { Meta, StoryObj } from '@storybook/react-vite'

import { changeAutoplay, NEVER } from '../../../.storybook/play'
import FrontHeader from './FrontHeader'
import { Open } from './HeaderPseudo.stories'
import { Open as OpenNav } from './Nav.stories'

const meta = {
  component: FrontHeader,
} satisfies Meta<typeof FrontHeader>

export default meta

type Story = StoryObj<typeof meta>

/** Without the script. `FrontTeaser` has a story with a working slider */
export const Default: Story = {}

export const OpenMenu: Story = { play: OpenNav.play }

export const OpenSchedule: Story = {
  parameters: Open.parameters,
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
  play: Open.play,
}
