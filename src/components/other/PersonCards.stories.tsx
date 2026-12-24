import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { PersonCards } from './PersonCards'

const meta = {
  component: PersonCards,
  decorators: [withContent],
} satisfies Meta<typeof PersonCards>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    persons: [
      { title: 'Голова парламенту', name: 'Шило Каріна', position: 'М-31' },
      {
        title: 'Голова волонтерського сектору',
        name: 'Михайло Усупашвілі',
        position: 'ІПЗ-21',
      },
      { title: 'Студентський омбудсмен', name: 'Шейко Владислав' },
    ],
  },
}
