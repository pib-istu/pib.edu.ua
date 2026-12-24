import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent } from '../../.storybook/decorators'
import { PageHeading } from './PageHeading'

const meta = {
  component: PageHeading,
  decorators: [withContent],
  args: { children: 'Спеціальності' },
} satisfies Meta<typeof PageHeading>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const TwoLines: Story = {
  args: {
    children:
      'Екологія, охорона навколишнього середовища та збалансоване природокористування',
  },
  decorators: [
    // Width of the content next to the sidebar
    (Story) => (
      <div style={{ width: '650px' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { level: 1 })
    const root = title.parentElement

    if (!root) throw new Error('The heading has no parent')

    // Otherwise the title overlaps the content below and pushes it aside
    await expect(title.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      root.getBoundingClientRect().bottom,
    )
  },
}
