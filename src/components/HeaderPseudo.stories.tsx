import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'

import {
  forceHover,
  waitUntilHidden,
  waitUntilShown,
} from '../../.storybook/play'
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

export const Hover: Story = {
  play: ({ canvas }) => {
    forceHover(canvas.getByRole('button'))
  },
}
export const Focus: Story = {
  play: ({ canvas }) => canvas.getByRole('button').focus(),
}
export const Pressed: Story = {
  play: async ({ canvas }) => {
    await userEvent.pointer({
      target: canvas.getByRole('button'),
      keys: '[MouseLeft>]',
    })
  },
}

export const Open: Story = {
  parameters: { site: { hasClientScript: true } },
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('button', { name: 'Розклад занять' })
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

    // The second click turns the popup back while it opens
    await userEvent.dblClick(trigger)
    await waitUntilHidden(file)

    await userEvent.keyboard('{Enter}')
    await waitUntilShown(file)

    // The popup opens again while it closes, so the end of the first animation must not hide it
    const popup = canvasElement.querySelector<HTMLElement>('#schedule-popup')
    const onHide = fn()
    const observer = new MutationObserver(() => {
      if (popup?.hidden) onHide()
    })

    if (popup) observer.observe(popup, { attributeFilter: ['hidden'] })

    await userEvent.dblClick(trigger)
    await new Promise((resolve) => setTimeout(resolve, 500))
    observer.disconnect()
    await expect(onHide).not.toHaveBeenCalled()
    await waitUntilShown(file)

    // Focus moves on from the last link. Outside of a full header, nothing else can get it
    const lastLink = within(popup ?? canvasElement)
      .getAllByRole('link')
      .at(-1)
    const outside = document.createElement('button')

    canvasElement.append(outside)
    lastLink?.focus()
    await waitUntilShown(file)
    await userEvent.tab()
    await waitUntilHidden(file)
    outside.remove()

    await userEvent.click(trigger)
    await waitUntilShown(file)

    await userEvent.tab()
    await userEvent.keyboard('{Escape}')
    // The popup is still closing
    file.focus()
    await expect(trigger).toHaveFocus()
    await waitUntilHidden(file)

    await userEvent.click(trigger)

    // In a full header, the menu and the slider must not cover them
    for (const { name } of SCHEDULE_FILES)
      await waitUntilShown(canvas.getByText(name))
  },
}
