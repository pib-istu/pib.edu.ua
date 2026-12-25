import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../.storybook/decorators'
import { WithSidebar } from './WithSidebar'

const meta = {
  component: WithSidebar,
  decorators: [withPage],
  args: {
    children: (
      <>
        <div id="page-header">
          <h1 className="text">Розклад занять </h1>
        </div>
        <p>
          Тут Ви можете завжди знайти останній розклад занять для Вашого курсу
        </p>
        <h2>Розклад занять:</h2>
      </>
    ),
  },
  parameters: { site: { pathname: '/other/schedule' } },
} satisfies Meta<typeof WithSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const NoSidebar: Story = {
  args: { shouldShowSidebar: false },
}
