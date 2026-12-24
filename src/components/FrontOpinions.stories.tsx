import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { changeAutoplay, NEVER, waitUntilShown } from '../../.storybook/play'
import FrontOpinions from './FrontOpinions'

const meta = {
  component: FrontOpinions,
  decorators: [
    // The home page adds these stylesheets
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-white/assets/style.css"
        />
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-black/assets/style.css"
        />
        <Story />
      </>
    ),
  ],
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
    const next = canvas.getByText('Next')
    const previous = canvas.getByText('Previous')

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

    // Back to the first opinion, so the story ends as it starts
    await userEvent.click(next)
    await waitUntilShown(first)
  },
}
