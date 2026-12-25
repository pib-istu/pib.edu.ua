import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent } from '../../.storybook/decorators'
import { forceHover } from '../../.storybook/play'
import { ArticleHeader } from './ArticleHeader'

const meta = {
  component: ArticleHeader,
  decorators: [withContent],
  args: {
    date: '2013-12-11',
    title:
      'Конференція на тему «Сучасні тенденції розвитку українського суспільства в ХХІ столітті: погляд молоді»',
    href: '/home/events/70-event-2013-12-11',
  },
} satisfies Meta<typeof ArticleHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hovered: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const date = canvas.getByText('11.12.2013').getBoundingClientRect()
    const title = canvas.getByRole('heading').getBoundingClientRect()
    const link = canvas.getByRole('link').getBoundingClientRect()

    await expect(title.top).toBeGreaterThan(date.bottom)
    await expect(link.top).toBeLessThanOrEqual(date.top)
    await expect(link.bottom).toBeGreaterThanOrEqual(title.bottom)
    await expect(link.height).toBeGreaterThanOrEqual(44)
  },
}
