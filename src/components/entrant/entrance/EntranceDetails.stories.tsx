import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { showHidden } from '../../../../.storybook/play'
import { EntranceDetails } from './EntranceDetails'

const meta = {
  component: EntranceDetails,
  decorators: [withContent],
  args: {
    id: 'details',
    title: 'Перелік осіб, які мають право на зарахування поза конкурсом',
    children: <p>Перелік осіб</p>,
  },
} satisfies Meta<typeof EntranceDetails>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
