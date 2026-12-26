import type { Meta, StoryObj } from '@storybook/react-vite'

import { changeAutoplay, NEVER } from '../../../.storybook/play'
import { HomeTeaserSlider } from '../home/HomeTeaserSlider'
import { Open as OpenNav } from './Nav.stories'
import { SiteHeader } from './SiteHeader'
import { Open } from './TopBar.stories'

const meta = {
  component: SiteHeader,
  parameters: { site: { pathname: '/pib/about' } },
} satisfies Meta<typeof SiteHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutScriptOnPhone: Story = {
  parameters: {
    viewport: {
      options: {
        phone: { name: 'Phone', styles: { width: '390px', height: '844px' } },
      },
    },
  },
  globals: { viewport: { value: 'phone' } },
  play: ({ canvas }) => {
    canvas.getByRole('navigation', { hidden: true }).hidden = false
  },
}

/** The current page is next to the hovered item */
export const OpenMenu: Story = {
  parameters: { site: { pathname: '/entrant/military' } },
  play: OpenNav.play,
}

/** Without the script. `HomeTeaserSlider` has a story with a working slider */
export const WithTeaser: Story = {
  args: { teaser: <HomeTeaserSlider /> },
  parameters: { site: { pathname: '/' } },
}

export const WithTeaserOpenMenu: Story = {
  ...WithTeaser,
  play: OpenNav.play,
}

/** The popup covers both the menu and the teaser */
export const WithTeaserOpenSchedule: Story = {
  ...WithTeaser,
  parameters: { site: { pathname: '/', hasClientScript: true } },
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
  play: Open.play,
}
