import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { changeAutoplay, NEVER, waitUntilShown } from '../../.storybook/play'
import FrontOpinions from './FrontOpinions'

const meta = {
  component: FrontOpinions,
  parameters: { site: { hasClientScript: true } },
} satisfies Meta<typeof FrontOpinions>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  beforeEach: () => {
    changeAutoplay(3_000)
  },
  play: async ({ canvas, canvasElement }) => {
    const first = canvas.getByText(/^-\sВячеслав Стрюк/)
    const second = canvas.getByText(/^-\sІщенко Роман Сергійович/)
    const last = canvas.getByText(/^-\sНечупієнко Єлізавета Володимирівна/)
    const next = canvas.getByRole('button', { name: 'Наступний відгук' })
    const previous = canvas.getByRole('button', { name: 'Попередній відгук' })

    // The slider moves on before any click, but only once, so a slow browser can't miss the second opinion
    changeAutoplay(NEVER)
    await waitUntilShown(second)

    await userEvent.click(previous)
    await waitUntilShown(first)

    await userEvent.click(next)
    await waitUntilShown(second)

    await userEvent.click(previous)
    await waitUntilShown(first)

    await userEvent.click(previous)
    await waitUntilShown(last)

    // The second click comes while the first opinion still moves in. `userEvent` can be too slow for that
    next.click()
    next.click()
    await waitUntilShown(first)

    await userEvent.click(previous)
    await waitUntilShown(last)

    const frame = canvasElement.querySelector('[data-slider]')

    frame?.scrollTo({ left: 100, behavior: 'instant' })
    await expect(frame?.scrollLeft).toBe(0)
    await expect(
      last.closest('[data-slide]')?.getBoundingClientRect().left,
    ).toBe(frame?.getBoundingClientRect().left)

    // Back to the first opinion, so the story ends as it starts
    await userEvent.click(next)
    await waitUntilShown(first)
  },
}
