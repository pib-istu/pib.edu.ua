import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent } from '../../.storybook/decorators'
import { Schedule } from './Schedule'
import { SCHEDULE_FILES } from './Schedule.fixtures'

const meta = {
  component: Schedule,
  decorators: [withContent],
  parameters: { site: { pathname: '/other/schedule' } },
} satisfies Meta<typeof Schedule>

export default meta

type Story = StoryObj<typeof meta>

/** Before the files load, and when there are none */
export const Empty: Story = {}

export const Filled: Story = {
  parameters: { site: { hasClientScript: true } },
  play: async ({ canvas }) => {
    for (const { name, url } of SCHEDULE_FILES)
      await expect(await canvas.findByRole('link', { name })).toHaveAttribute(
        'href',
        url,
      )
  },
}
