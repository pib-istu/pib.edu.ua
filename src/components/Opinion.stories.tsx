import type { Meta, StoryObj } from '@storybook/react-vite'

import strukPhoto from '../assets/opinions/V-Struk.jpg?url'
import { withContent } from '../../.storybook/decorators'
import { Opinion } from './Opinion'

const meta = {
  component: Opinion,
  decorators: [withContent],
  parameters: { site: { pathname: '/home/reviews' } },
  args: {
    photoSrc: strukPhoto,
    photoAlt: 'Вячеслав Стрюк, начальник відділення ПАТ «КБ «ГЛОБУС»',
    author: (
      <>
        -&nbsp;Вячеслав Стрюк,
        <br />
        &nbsp; начальник відділення ПАТ «КБ «ГЛОБУС»
      </>
    ),
    children: (
      <p>
        Мабуть кожен випускник ПІБ МНТУ може бути гордий тим, що навчався тут і
        отримав знання, які допомогли у творчому становленні в житті.
      </p>
    ),
  },
} satisfies Meta<typeof Opinion>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Compact: Story = { args: { isCompact: true } }
