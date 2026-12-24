import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { withHeader } from '../../.storybook/decorators'
import { forceHover, waitUntilShown } from '../../.storybook/play'
import Nav from './Nav'

const meta = {
  component: Nav,
  decorators: [withHeader],
} satisfies Meta<typeof Nav>

export default meta

type Story = StoryObj<typeof meta>

export const Home: Story = {
  parameters: { site: { pathname: '/' } },
}

export const NestedPage: Story = {
  parameters: { site: { pathname: '/pib/about' } },
}

/** Submenus open for the item in focus and everything around it */
export const Keyboard: Story = {
  parameters: { site: { pathname: '/pib/about' } },
  play: async ({ canvas }) => {
    const item = canvas.getByText('Новини')

    await expect(item).not.toBeVisible()

    await userEvent.tab()
    await waitUntilShown(item)

    await userEvent.tab()
    await expect(item.parentElement).toHaveFocus()
  },
}

/** The third level is open, so the first and the second are too. The current page is next to the hovered item */
export const Open: Story = {
  parameters: { site: { pathname: '/entrant/courses/course-psychology' } },
  play: async ({ canvas }) => {
    const course = canvas.getByText('Інженерія програмного забезпечення', {
      ignore: '[href^="/business-college"] *',
    })

    await expect(course).not.toBeVisible()

    forceHover(course)

    await waitUntilShown(course)
  },
}
