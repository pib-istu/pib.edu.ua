import type { Meta, StoryObj } from '@storybook/react-vite'

import { PageHeading } from '../PageHeading'
import { withPage } from '../../../.storybook/decorators'
import { PageContent } from './PageContent'

const meta = {
  component: PageContent,
  decorators: [withPage],
  args: {
    children: (
      <>
        <PageHeading>Розклад занять </PageHeading>
        <p>
          Тут Ви можете завжди знайти останній розклад занять для Вашого курсу
        </p>
        <h2>Розклад занять:</h2>
      </>
    ),
  },
  parameters: { site: { pathname: '/other/schedule' } },
} satisfies Meta<typeof PageContent>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const NoSidebar: Story = {
  args: { shouldShowSidebar: false },
}
