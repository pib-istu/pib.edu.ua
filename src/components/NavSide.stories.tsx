import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../.storybook/decorators'
import NavSide from './NavSide'

const meta = {
  component: NavSide,
  decorators: [
    // The menu takes no space, so without content next to it the page would cut it off
    (Story) => (
      <>
        <div id="other_menu_wrapper" />
        <Story />
        <div
          id="other_content"
          className="menu-other"
          style={{ height: '500px' }}
        />
      </>
    ),
    withPage,
  ],
} satisfies Meta<typeof NavSide>

export default meta

type Story = StoryObj<typeof meta>

export const Section: Story = {
  parameters: { site: { pathname: '/pib/about' } },
}

export const NestedSection: Story = {
  parameters: { site: { pathname: '/entrant/courses/course-it' } },
}

export const LongLinks: Story = {
  parameters: { site: { pathname: '/entrant/entrance' } },
}
