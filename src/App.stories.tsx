import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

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
    const link = canvas.getByRole('link', { name: 'Перейти до вмісту' })

    await userEvent.tab()
    await expect(link).toHaveFocus()
    await waitUntilShown(link)
  },
}

export const Home: Story = {
  args: { pathname: '/', view: HomeView },
  parameters: { site: { hasClientScript: true } },
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
}
