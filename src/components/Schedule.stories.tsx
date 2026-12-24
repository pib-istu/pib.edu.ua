import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn } from 'storybook/test'

import { withContent } from '../../.storybook/decorators'
import Schedule from './Schedule'
import { createScheduleServer, SCHEDULE_FILES } from './Schedule.fixtures'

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
  parameters: {
    site: { clientScript: () => import('./Schedule.client') },
  },
  beforeEach: () => {
    spyOn(window, 'fetch').mockImplementation(
      createScheduleServer(() => Response.json(SCHEDULE_FILES)),
    )
  },
  play: async ({ canvas }) => {
    for (const { name, url } of SCHEDULE_FILES)
      await expect(await canvas.findByRole('link', { name })).toHaveAttribute(
        'href',
        url,
      )
  },
}
