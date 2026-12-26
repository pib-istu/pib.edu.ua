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

export const LongOnPhone: Story = {
  args: {
    children: 'Студентське самоврядування Полтавського інституту бізнесу',
  },
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const { clientHeight, clientWidth, scrollWidth } =
      canvas.getByRole('heading')

    // Several lines instead of an ellipsis
    await expect(scrollWidth).toBe(clientWidth)
    await expect(clientHeight).toBeGreaterThan(60)
  },
}
