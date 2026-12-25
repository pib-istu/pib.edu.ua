import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'

import { forceHover, forceActive } from '../../.storybook/play'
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
    const link = canvas.getByRole('link')
    const label = document.createRange()

    label.selectNodeContents(link)
    const top = label.getBoundingClientRect().top

    forceHover(link)
    forceActive(link)

    await waitFor(() =>
      expect(label.getBoundingClientRect().top).toBeGreaterThan(top),
    )
  },
}

export const SplitPressed: Story = {
  ...Split,
  play: Pressed.play,
}
export const WidePressed: Story = {
  ...Wide,
  play: Pressed.play,
}
