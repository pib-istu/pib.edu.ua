import type { Meta, StoryObj } from '@storybook/react-vite'

import { Files } from './Files'

const meta = {
  component: Files,
} satisfies Meta<typeof Files>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    files: [
      { type: 'file', name: 'Ліцензія', ext: 'pdf', url: '/license.pdf' },
      {
        type: 'file',
        name: 'Розклад занять',
        ext: 'xlsx',
        url: '/schedule.xlsx',
      },
      {
        type: 'file',
        name: 'Заява на вступ',
        ext: 'doc',
        url: '/application.doc',
      },
      { type: 'file', name: 'Невідомий тип', ext: 'xyz', url: '/unknown.xyz' },
    ],
  },
}

export const Empty: Story = {
  args: { files: [] },
}
