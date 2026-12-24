import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontHeader from './FrontHeader'
import { Open } from './Nav.stories'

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

export const OpenMenu: Story = { play: Open.play }
