import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../.storybook/play'
import { withPage } from '../../.storybook/decorators'
import Pib from './pib'

const meta = {
  component: Pib,
  decorators: [withPage],
  parameters: { site: { pathname: '/pib' } },
} satisfies Meta<typeof Pib>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AboutHover: Story = {
  play: ({ canvas }) => {
    forceHover(canvas.getByText('Про ВНЗ'))
  },
}

export const CollegeHover: Story = {
  play: ({ canvas }) => {
    forceHover(canvas.getByText('Полтавський бізнес-коледж'))
  },
}

export const MilitaryHover: Story = {
  play: ({ canvas }) => {
    forceHover(canvas.getByText('Військова Кафедра'))
  },
}
