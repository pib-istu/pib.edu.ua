import type { Meta, StoryObj } from '@storybook/react-vite'

import FrontTeaser from './FrontTeaser'

const meta = {
  component: FrontTeaser,
  decorators: [
    // The home page adds this stylesheet and positions the slider inside its header
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-black/assets/style.css"
        />
        <div id="front_header">
          <div id="front_header_wrapper">
            <Story />
          </div>
        </div>
      </>
    ),
  ],
  parameters: {
    site: { clientScript: () => import('./FrontTeaser.client') },
    docs: { story: { height: '700px' } },
  },
} satisfies Meta<typeof FrontTeaser>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
