import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { withHeader } from '../../../.storybook/decorators'
import { forceHover, waitUntilShown } from '../../../.storybook/play'
import { Nav } from './Nav'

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

/** The pointer rests on the next section, whose submenu opens in the same place */
export const KeyboardAndPointer: Story = {
  parameters: { site: { pathname: '/pib/about' } },
  play: async ({ canvas }) => {
    forceHover(canvas.getByText('Бізнес-коледж'))

    // Focus opens the submenu with the next item
    for (const name of ['Абітурієнту', 'Спеціальності', 'Психологія']) {
      const [item] = canvas.getAllByText(name)

      if (!item) throw new Error(`No item "${name}"`)

      await waitUntilShown(item)
      item.closest('a')?.focus()
    }

    // Still visible after its submenu and the hovered one are open
    await waitUntilShown(canvas.getByText('Психологія'))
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

/** The window has no room to the right of the second level, so it opens to the left */
export const NarrowWindow: Story = {
  parameters: {
    site: { pathname: '/pib/about' },
    viewport: {
      options: {
        narrow: {
          name: 'Narrow',
          styles: { width: '1000px', height: '700px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'narrow' } },
  play: async ({ canvas }) => {
    const course = canvas.getByText('Нафтогазова інженерія та технології')
    const { clientWidth, scrollWidth } = document.documentElement

    // Closed submenus don't widen the page
    await expect(scrollWidth).toBe(clientWidth)

    forceHover(course)
    await waitUntilShown(course)

    const { left, right } = course.getBoundingClientRect()

    await expect(left).toBeGreaterThanOrEqual(0)
    await expect(right).toBeLessThanOrEqual(clientWidth)
  },
}
