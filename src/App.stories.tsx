import type { Meta, StoryObj } from '@storybook/react-vite'

import { changeAutoplay, NEVER } from '../.storybook/play'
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

export const Home: Story = {
  args: { pathname: '/', view: HomeView },
  parameters: { site: { hasClientScript: true } },
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
}
