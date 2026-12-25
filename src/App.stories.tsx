import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import { changeAutoplay, NEVER, waitUntilShown } from '../.storybook/play'
import { App } from './App'
import HomeView from './views/index'
import ActivityView from './views/pib/activity'

const meta = {
  component: App,
  parameters: { docs: { story: { height: '900px' } } },
} satisfies Meta<typeof App>

export default meta

type Story = StoryObj<typeof meta>

export const InnerPage: Story = {
  args: { pathname: '/pib/activity', view: ActivityView },
}

export const SkipLink: Story = {
  ...InnerPage,
  play: async ({ canvas }) => {
    const link = canvas.getByRole<HTMLAnchorElement>('link', {
      name: 'Перейти до вмісту',
    })
    const content = canvas.getByRole('main')

    await userEvent.tab()
    await expect(link).toHaveFocus()
    await waitUntilShown(link)

    // Vitest loses its page when a link is clicked, so go to the address of the link instead
    location.hash = link.hash
    await waitFor(() => expect(content.matches(':target')).toBe(true))

    // The browser goes on from the target, but simulated keys go on from the focused element
    content.tabIndex = -1
    content.focus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('link', { name: /АКТУАЛЬНІ ПРОБЛЕМИ/ }),
    ).toHaveFocus()
  },
}

export const Home: Story = {
  args: { pathname: '/', view: HomeView },
  parameters: { site: { hasClientScript: true } },
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
}
