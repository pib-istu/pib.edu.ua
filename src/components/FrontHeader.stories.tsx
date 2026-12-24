import type { Meta, StoryObj } from '@storybook/react-vite'

import { changeAutoplay, NEVER, waitUntilShown } from '../../.storybook/play'
import FrontHeader from './FrontHeader'
import { Open } from './HeaderPseudo.stories'
import { Open as OpenNav } from './Nav.stories'

const meta = {
  component: FrontHeader,
  decorators: [
    // The home page adds this stylesheet
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-black/assets/style.css"
        />
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof FrontHeader>

export default meta

type Story = StoryObj<typeof meta>

/** Before the slider starts. `FrontTeaser` has a story with a working one */
export const Default: Story = {}

export const OpenMenu: Story = { play: OpenNav.play }

export const OpenSchedule: Story = {
  parameters: Open.parameters,
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
  play: async (context) => {
    // Until the slider starts, its last slide covers the first one
    await waitUntilShown(
      context.canvas.getByRole('heading', { name: 'Вступ 2025', level: 3 }),
    )
    await Open.play?.(context)
  },
}
