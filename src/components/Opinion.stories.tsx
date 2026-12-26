import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import strukPhoto from '../assets/opinions/V-Struk.jpg?url'
import { withContent } from '../../.storybook/decorators'
import { waitUntilShown } from '../../.storybook/play'
import { Opinion } from './Opinion'
import { OPINIONS } from './opinions'

const meta = {
  component: Opinion,
  decorators: [withContent],
  parameters: { site: { pathname: '/home/reviews' } },
  args: {
    photoSrc: strukPhoto,
    name: 'Вячеслав Стрюк',
    position: ['начальник відділення ПАТ «КБ «ГЛОБУС»'],
    textSize: 'large',
    paragraphs: [
      'Мабуть, кожен випускник ПІБ МНТУ може бути гордий тим, що навчався тут і отримав знання, які допомогли у творчому становленні в житті.',
    ],
  },
} satisfies Meta<typeof Opinion>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Compact: Story = { args: { isCompact: true } }

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}

/** On phones long opinions of the home page fold */
export const Folded: Story = {
  args: { ...OPINIONS[0], isCompact: true },
  parameters: { site: { hasClientScript: true } },
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ args, canvas }) => {
    const text = canvas.getByText(args.paragraphs[0] ?? '').parentElement

    if (!text) throw new Error('No text to fold')

    const getHiddenHeight = () => text.scrollHeight - text.clientHeight

    // The script measures the text only when the browser draws it
    const open = await canvas.findByRole('button', { name: 'Читати повністю' })

    await waitUntilShown(open)
    await expect(getHiddenHeight()).toBeGreaterThan(0)

    await userEvent.click(open)
    await waitUntilShown(canvas.getByRole('button', { name: 'Згорнути' }))
    await expect(getHiddenHeight()).toBe(0)

    await userEvent.click(canvas.getByRole('button', { name: 'Згорнути' }))
    await waitUntilShown(open)
    await expect(getHiddenHeight()).toBeGreaterThan(0)
  },
}
