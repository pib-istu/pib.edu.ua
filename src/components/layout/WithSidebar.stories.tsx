import type { Meta, StoryObj } from '@storybook/react-vite'

import { PageHeader } from '../PageHeader'
import { withPage } from '../../../.storybook/decorators'
import { WithSidebar } from './WithSidebar'

const meta = {
  component: WithSidebar,
  decorators: [withPage],
  args: {
    children: (
      <>
        <PageHeader>Розклад занять </PageHeader>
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
