import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { forceHover } from '../../.storybook/play'
import { ActionLink } from './ActionLink'

const meta = {
  component: ActionLink,
  args: {
    href: '/pib/about',
    variant: 'compact',
    children: 'Дізнатися більше',
  },
} satisfies Meta<typeof ActionLink>

export default meta
type Story = StoryObj<typeof meta>

export const Compact: Story = {}
export const Split: Story = {
  args: { variant: 'split', children: 'Ознайомитись', href: '/pib#courses' },
}
export const SplitOffset: Story = {
  args: {
    variant: 'splitOffset',
    children: 'Детальніше',
    href: '/other/juridical-help',
  },
}
export const Wide: Story = {
  args: {
    variant: 'wide',
    children: 'Подати заявку на вступ',
    href: '/entrant/apply',
  },
}

export const Hover: Story = {
  ...Split,
  play: ({ canvas }) => {
    forceHover(canvas.getByRole('link'))
  },
}
export const Focus: Story = {
  ...Wide,
  play: ({ canvas }) => canvas.getByRole('link').focus(),
}
export const Pressed: Story = {
  play: async ({ canvas }) => {
    await userEvent.pointer({
      target: canvas.getByRole('link'),
      keys: '[MouseLeft>]',
    })
  },
}

export const WidePressed: Story = {
  ...Wide,
  play: Pressed.play,
}
export const WideBackedPressed: Story = {
  args: { ...Wide.args, variant: 'wideBacked' },
  play: Pressed.play,
}
