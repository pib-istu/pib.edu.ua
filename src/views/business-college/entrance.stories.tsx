import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { withPage } from '../../../.storybook/decorators'
import {
  showHidden,
  waitUntilHidden,
  waitUntilShown,
} from '../../../.storybook/play'
import Entrance from './entrance'

const meta = {
  component: Entrance,
  decorators: [withPage],
  parameters: { site: { pathname: '/business-college/entrance' } },
} satisfies Meta<typeof Entrance>

export default meta

type Story = StoryObj<typeof meta>

/** Visitors see one section at a time. Here all are open to show how they look */
export const AllSections: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}

export const Accordions: Story = {
  parameters: {
    site: { hasClientScript: true },
  },
  play: async ({ canvas }) => {
    const findTrigger = (name: string | RegExp) =>
      canvas.getByRole('button', { name })

    const grade9 = canvas.getByText(/^Особи які здобули базову загальну/)
    const grade11 = canvas.getByText(/^Особи, які здобули повну загальну/)
    const vocational = canvas.getByText(/^Випускники професійно-технічних/)
    const professions = canvas.getByText(/^Перелік спеціальностей для прийому/)

    await waitUntilHidden(grade9)
    await waitUntilHidden(grade11)
    await waitUntilHidden(vocational)

    await userEvent.click(findTrigger(/^Випускник 9 класу/))
    await waitUntilShown(grade9)

    await userEvent.click(findTrigger(/^Випускник 11 класу/))
    await waitUntilShown(grade11)
    await waitUntilHidden(grade9)

    await userEvent.click(findTrigger(/^Випускник 11 класу/))
    await waitUntilHidden(grade11)

    await userEvent.click(findTrigger(/^Випускник ПТНЗ/))
    await waitUntilShown(vocational)
    await waitUntilHidden(professions)

    await userEvent.click(findTrigger(/^Споріднені професії/))
    await waitUntilShown(professions)

    await userEvent.click(findTrigger(/^Споріднені професії/))
    await waitUntilHidden(professions)
    await waitUntilShown(vocational)

    // The story ends with both levels open, so screenshots show their active items
    await userEvent.click(findTrigger(/^Споріднені професії/))
    await waitUntilShown(professions)
  },
}
