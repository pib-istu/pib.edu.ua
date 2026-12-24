import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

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
  play: async ({ canvas }) => {
    const first = canvas.getByText(/^-\sВячеслав Стрюк/)
    const second = canvas.getByText(/^-\sІщенко Роман Сергійович/)
    const last = canvas.getByText(/^-\sНечупієнко Єлізавета Володимирівна/)
    const next = canvas.getByRole('button', { name: 'Наступний відгук' })
    const previous = canvas.getByRole('button', { name: 'Попередній відгук' })

    // The slider moves on before any click
    await waitUntilShown(second)

    changeAutoplay(NEVER)
    await userEvent.click(previous)
    await waitUntilShown(first)

    await userEvent.click(next)
    await waitUntilShown(second)

    await userEvent.click(previous)
    await waitUntilShown(first)

    await userEvent.click(previous)
    await waitUntilShown(last)

    // The second click comes while the first opinion still moves in
    await userEvent.click(next)
    await userEvent.click(next)
    await waitUntilShown(first)

    await userEvent.click(previous)
    await waitUntilShown(last)

    // Back to the first opinion, so the story ends as it starts
    await userEvent.click(next)
    await waitUntilShown(first)
  },
}
