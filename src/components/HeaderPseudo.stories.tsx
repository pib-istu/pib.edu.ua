import type { Meta, StoryObj } from '@storybook/react-vite'
import { spyOn, userEvent } from 'storybook/test'

import { waitUntilHidden, waitUntilShown } from '../../.storybook/play'
import HeaderPseudo from './HeaderPseudo'
import { createScheduleServer, SCHEDULE_FILES } from './Schedule.fixtures'

const meta = {
  component: HeaderPseudo,
  decorators: [
    (Story) => (
      <div id="other_header">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HeaderPseudo>

export default meta

type Story = StoryObj<typeof meta>

export const Closed: Story = {}

export const Open: Story = {
  parameters: {
    site: {
      clientScript: async () => {
        await import('./Schedule.client')
        await import('./HeaderPseudo.client')
      },
    },
  },
  beforeEach: () => {
    spyOn(window, 'fetch').mockImplementation(
      createScheduleServer(() => Response.json(SCHEDULE_FILES)),
    )
  },
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('link', { name: 'Розклад занять' })
    const hint = canvas.getByText(/Тут Ви можете завжди знайти/)
    const file = await canvas.findByText('Розклад занять 1 курс')

    await waitUntilHidden(file)

    await userEvent.click(trigger)
    await waitUntilShown(file)

    await userEvent.click(hint)
    // Longer than the popup takes to close
    await new Promise((resolve) => setTimeout(resolve, 500))
    await waitUntilShown(file)

    await userEvent.click(canvasElement)
    await waitUntilHidden(file)

    await userEvent.click(trigger)
    await waitUntilShown(file)

    await userEvent.click(trigger)
    await waitUntilHidden(file)

    await userEvent.click(trigger)
    await waitUntilShown(file)
  },
}
