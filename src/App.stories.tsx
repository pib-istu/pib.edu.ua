import type { Meta, StoryObj } from '@storybook/react-vite'

import { changeAutoplay, NEVER, waitUntilShown } from '../.storybook/play'
import App from './App'
import NotFoundView from './views/404'
import HomeView from './views/index'

const meta = {
  component: App,
  parameters: { docs: { story: { height: '900px' } } },
} satisfies Meta<typeof App>

export default meta

type Story = StoryObj<typeof meta>

export const InnerPage: Story = {
  args: { pathname: '/404', view: NotFoundView },
}

export const Home: Story = {
  args: { pathname: '/', view: HomeView },
  parameters: { site: { hasClientScript: true } },
  beforeEach: () => {
    changeAutoplay(NEVER)
  },
  // Until the slider starts, its last slide covers the first one
  play: async ({ canvas }) => {
    await waitUntilShown(
      canvas.getByRole('heading', { name: 'Вступ 2025', level: 3 }),
    )
  },
}
