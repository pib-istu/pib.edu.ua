import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { waitUntilShown } from '../../.storybook/play'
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

export const Default: Story = {
  play: async ({ canvas }) => {
    /** Every teaser has a slide and an item in the list next to it */
    const findTeaser = (name: string) => ({
      navItem: canvas.getByRole('heading', { name, level: 4 }),
      slide: canvas.getByRole('heading', { name, level: 3, hidden: true }),
    })

    const first = findTeaser('Вступ 2025')
    const second = findTeaser('Полтавський бізнес-коледж')

    // Until the slider starts, its last slide covers the first one
    await waitUntilShown(first.slide)

    await userEvent.click(second.navItem)
    await waitUntilShown(second.slide)

    // Back to the first slide, so the story ends as it starts
    await userEvent.click(first.navItem)
    await waitUntilShown(first.slide)
  },
}
