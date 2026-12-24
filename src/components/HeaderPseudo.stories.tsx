import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { waitUntilHidden, waitUntilShown } from '../../.storybook/play'
import HeaderPseudo from './HeaderPseudo'
import headerStyles from './OtherHeader.module.scss'
import { SCHEDULE_FILES } from './Schedule.fixtures'

const meta = {
  component: HeaderPseudo,
  decorators: [
    (Story) => (
      <div className={headerStyles.root}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HeaderPseudo>

export default meta

type Story = StoryObj<typeof meta>

export const Closed: Story = {}

export const Open: Story = {
  parameters: { site: { hasClientScript: true } },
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

    // In a full header, the menu and the slider must not cover them
    for (const { name } of SCHEDULE_FILES)
      await waitUntilShown(canvas.getByText(name))
  },
}
