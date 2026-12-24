import type { Meta, StoryObj } from '@storybook/react-vite'
import { spyOn } from 'storybook/test'

import { waitUntilShown } from '../.storybook/play'
import App from './App'
import {
  createScheduleServer,
  SCHEDULE_FILES,
} from './components/Schedule.fixtures'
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

/** The only story with the whole bundle, so it notices when one module breaks the others */
export const Home: Story = {
  args: { pathname: '/', view: HomeView },
  parameters: { site: { clientScript: () => import('./client') } },
  beforeEach: () => {
    spyOn(window, 'fetch').mockImplementation(
      createScheduleServer(() => Response.json(SCHEDULE_FILES)),
    )
  },
  // Until the slider starts, its last slide covers the first one
  play: async ({ canvas }) => {
    await waitUntilShown(
      canvas.getByRole('heading', { name: 'Вступ 2025', level: 3 }),
    )
  },
}
