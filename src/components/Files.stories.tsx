import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { Files } from './Files'

const meta = {
  component: Files,
  decorators: [withContent],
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
      {
        type: 'file',
        name: 'ПОЛОЖЕННЯ ПРО АНКЕТУВАННЯ (ОПИТУВАННЯ) УЧАСНИКІВ ОСВІТНЬОГО ПРОЦЕСУ ТА ВСІХ ЗАЦІКАВЛЕНИХ ОСІБ ПІБ МНТУ',
        ext: 'pdf',
        url: '/survey.pdf',
      },
      { type: 'file', name: 'Невідомий тип', ext: 'xyz', url: '/unknown.xyz' },
    ],
  },
}

export const Empty: Story = {
  args: { files: [] },
}
