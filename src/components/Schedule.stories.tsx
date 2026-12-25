import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn, userEvent } from 'storybook/test'

import { withContent } from '../../.storybook/decorators'
import { Schedule } from './Schedule'
import { createScheduleServer, SCHEDULE_FILES } from './Schedule.fixtures'

const meta = {
  component: Schedule,
  decorators: [withContent],
  parameters: { site: { pathname: '/other/schedule' } },
} satisfies Meta<typeof Schedule>

export default meta

type Story = StoryObj<typeof meta>

export const Loading: Story = {
  play: ({ canvas }) => {
    canvas.getByText('Завантажуємо розклад…').hidden = false
  },
}

export const Empty: Story = {
  play: ({ canvas }) => {
    canvas.getByText('Розкладу поки немає.').hidden = false
  },
}

export const Failed: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: ({ canvas }) => {
    const message = canvas.getByText(
      'Не вдалося завантажити розклад.',
    ).parentElement

    if (message) message.hidden = false
  },
}

export const RetryOnPhone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  parameters: { site: { hasClientScript: true } },
  beforeEach: () => {
    spyOn(window, 'fetch').mockImplementationOnce(
      createScheduleServer(() => new Response(null, { status: 503 })),
    )
  },
  play: async ({ canvas }) => {
    const retry = await canvas.findByRole('button', {
      name: 'Спробувати ще раз',
    })

    await expect(retry.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      44,
    )
    retry.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveFocus()

    for (const { name, url } of SCHEDULE_FILES)
      await expect(await canvas.findByRole('link', { name })).toHaveAttribute(
        'href',
        url,
      )
  },
}
