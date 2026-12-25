import type { Meta, StoryObj } from '@storybook/react-vite'

import Nav from './Nav'

const meta = {
  component: Nav,
  decorators: [
    // The menu is positioned inside the page header
    (Story) => (
      <div id="other_header">
        <div id="other_header_wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Nav>

export default meta

type Story = StoryObj<typeof meta>

export const Home: Story = {
  parameters: { site: { pathname: '/' } },
}

export const NestedPage: Story = {
  parameters: { site: { pathname: '/pib/about' } },
}
