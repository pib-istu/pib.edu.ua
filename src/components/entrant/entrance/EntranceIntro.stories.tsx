import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { EntranceIntro } from './EntranceIntro'

const meta = {
  component: EntranceIntro,
  decorators: [withContent],
  args: {
    children:
      'На даній сторінці ви зможете знайти детальну інформацію щодо вступу.',
  },
} satisfies Meta<typeof EntranceIntro>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
