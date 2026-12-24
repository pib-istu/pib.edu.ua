import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { ArticleHeader } from './ArticleHeader'

const meta = {
  component: ArticleHeader,
  decorators: [withContent],
  args: {
    date: '2013-12-11',
    title:
      'Конференція на тему «Сучасні тенденції розвитку українського суспільства в ХXІ столітті: погляд молоді»',
    href: '/home/events/70-event-2013-12-11',
  },
} satisfies Meta<typeof ArticleHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hovered: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
