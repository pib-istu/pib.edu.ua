import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import {
  changeAutoplay,
  NEVER,
  showHidden,
  waitUntilShown,
} from '../../../.storybook/play'
import { OPINIONS } from '../opinions'
import { HomeOpinions } from './HomeOpinions'

const meta = {
  component: HomeOpinions,
  parameters: { site: { hasClientScript: true } },
} satisfies Meta<typeof HomeOpinions>

export default meta

type Story = StoryObj<typeof meta>

/** The script would run only once per page. `Opinion` has a story that folds, and `Slider` one that scrolls */
export const Phone: Story = {
  parameters: { site: { hasClientScript: false } },
  globals: { viewport: { value: 'mobile1' } },
  play: ({ canvasElement }) => {
    showHidden(canvasElement)
  },
}

export const Default: Story = {
  beforeEach: () => {
    changeAutoplay(3_000)
  },
  play: async ({ canvas }) => {
    const findAuthor = (position: number) =>
      canvas.getByText(OPINIONS.at(position)?.name ?? '')
    const first = findAuthor(0)
    const second = findAuthor(1)
    const last = findAuthor(-1)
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

    // Back to the first opinion, so the story ends as it starts
    await userEvent.click(next)
    await waitUntilShown(first)
  },
}
