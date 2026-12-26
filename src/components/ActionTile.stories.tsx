import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { ActionTile } from './ActionTile'

const meta = {
  component: ActionTile,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
  args: {
    href: '/contact',
    title: 'Є запитання?',
    icon: 'call',
    size: 'medium',
  },
} satisfies Meta<typeof ActionTile>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDescription: Story = {
  args: { description: 'Зв’яжіться з нами' },
}

export const Small: Story = {
  args: {
    href: '/entrant/entrance',
    title: 'Вступ до ПІБ МНТУ',
    description: 'Про процес та умови вступу',
    icon: 'student',
    size: 'small',
  },
}

export const Large: Story = {
  args: {
    href: '/pib/benefits',
    title: 'Чому ПІБ МНТУ',
    description: 'Дізнайтеся про наші ключові переваги',
    icon: 'reasons',
    size: 'large',
  },
}

export const Phone: Story = {
  ...Large,
  globals: { viewport: { value: 'mobile1' } },
}

export const Hovered: Story = {
  ...WithDescription,
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
