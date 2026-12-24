import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import Institute from './pib'

const meta = {
  component: Institute,
  parameters: { site: { pathname: '/pib' } },
  decorators: [
    (Story) => (
      <div id="other_main">
        <div className="wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Institute>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AboutHover: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByText('Про ВНЗ'))
  },
}

export const CollegeHover: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByText('Полтавський бізнес-коледж'))
  },
}

export const MilitaryHover: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByText('Військова Кафедра'))
  },
}
