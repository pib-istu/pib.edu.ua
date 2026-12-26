import type { Meta, StoryObj, StoryContext } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { withHeader } from '../../../.storybook/decorators'
import {
  forceHover,
  waitUntilHidden,
  waitUntilShown,
} from '../../../.storybook/play'
import { Nav } from './Nav'
import { SiteHeader } from './SiteHeader'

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
    canvas.getByRole('navigation', { hidden: true }).hidden = false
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
    canvas.getByRole('navigation', { hidden: true }).hidden = false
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
export const Open = {
  parameters: { site: { pathname: '/entrant/courses/course-psychology' } },
  play: async ({ canvas }: Pick<StoryContext, 'canvas'>) => {
    canvas.getByRole('navigation', { hidden: true }).hidden = false
    const course = canvas.getByText('Інженерія програмного забезпечення', {
      ignore: '[href^="/business-college"] *',
    })

    await expect(course).not.toBeVisible()

    forceHover(course)

    await waitUntilShown(course)
  },
} satisfies Story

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
    canvas.getByRole('navigation', { hidden: true }).hidden = false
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

export const CurrentCourse: Story = {
  parameters: {
    site: { pathname: '/entrant/courses/course-it', hasClientScript: true },
    viewport: {
      options: {
        phone: {
          name: 'Phone',
          styles: { width: '320px', height: '640px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'phone' } },
  render: () => (
    <>
      <SiteHeader />
      <button type="button">Outside</button>
    </>
  ),
  play: async ({ canvas, canvasElement, step }) => {
    const menu = canvas.getByRole('button', { name: 'Відкрити меню' })
    const outside = canvas.getByRole('button', { name: 'Outside' })
    const toggle = (title: string) =>
      canvas.getByRole('button', { name: `Сторінки розділу «${title}»` })

    menu.focus()
    await userEvent.keyboard('{Enter}')
    const course = canvas.getByRole('link', {
      name: 'Інженерія програмного забезпечення',
    })

    await expect(course).toHaveFocus()
    await expect(outside.inert).toBe(true)
    const section = toggle('Абітурієнту')
    const panel = canvas.getByRole('navigation')

    await expect(section.getBoundingClientRect().top).toBe(
      panel.getBoundingClientRect().top,
    )
    await expect(toggle('Спеціальності')).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await userEvent.click(toggle('Вступ до ПІБ МНТУ'))
    await expect(course).not.toBeVisible()
    await expect(canvas.getByText('Умови прийому МОН')).toBeVisible()
    await userEvent.click(toggle('Студенту'))
    await expect(
      canvas.getByRole('link', { name: 'Розклад занять' }),
    ).toBeVisible()
    await expect(toggle('Абітурієнту')).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await userEvent.click(toggle('Абітурієнту'))
    await expect(toggle('Вступ до ПІБ МНТУ')).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await userEvent.keyboard('{Escape}')
    await expect(menu).toHaveFocus()
    await expect(outside.inert).toBe(false)

    await userEvent.click(menu)
    await expect(course).toHaveFocus()
    const backdrop = canvasElement.querySelector<HTMLElement>(
      '[data-nav-backdrop]',
    )

    if (!backdrop) throw new Error('Missing backdrop')

    await userEvent.click(backdrop)
    await expect(menu).toHaveFocus()
    await expect(course).not.toBeVisible()

    // Only the browser test runner can resize the story's viewport.
    if ('__vitest_browser__' in window) {
      await step('Switch to desktop with the menu open', async () => {
        const { page } = await import('vitest/browser')

        await page.viewport(974, 640)
        await userEvent.click(menu)
        await expect(outside.inert).toBe(true)
        await page.viewport(975, 640)
        await waitFor(() => expect(outside.inert).toBe(false))
        await expect(panel).toBeVisible()
        await expect(backdrop).not.toBeVisible()
        await expect(section).toHaveAttribute('aria-expanded', 'false')
      })

      await step('Open submenus of the desktop menu by touch', async () => {
        const followed: (string | null)[] = []
        const onClick = (event: MouseEvent) => {
          if (event.defaultPrevented || !(event.target instanceof Element))
            return

          // Leaving the page would end the test.
          event.preventDefault()
          followed.push(event.target.closest('a')?.getAttribute('href') ?? null)
        }
        const tap = async (title: string) => {
          await userEvent.pointer({
            keys: '[TouchA]',
            target: within(panel).getAllByText(title, { selector: 'span' })[0],
          })

          // Unlike after a real tap, this focus is visible and keeps the submenu open.
          if (document.activeElement instanceof HTMLElement)
            document.activeElement.blur()
        }
        const news = canvas.getByText('Новини')

        // The panel left visible focus there, which keeps the submenus around it open.
        course.blur()
        window.addEventListener('click', onClick)

        try {
          await tap('Абітурієнту')
          await waitUntilShown(canvas.getByText('Військова кафедра'))
          await expect(followed).toEqual([])

          await tap('Спеціальності')
          await waitUntilShown(course)
          await expect(followed).toEqual([])
          await tap('Спеціальності')
          await expect(followed).toEqual(['/entrant/courses'])

          await tap('Головна')
          await waitUntilShown(news)
          await expect(course).not.toBeVisible()
          await userEvent.keyboard('{Escape}')
          await waitUntilHidden(news)

          await tap('Студенту')
          await waitUntilShown(canvas.getByText('Фотоархів'))
          await tap('Студенту')
          await waitUntilHidden(canvas.getByText('Фотоархів'))

          await tap('Головна')
          await waitUntilShown(news)
          await userEvent.pointer({ keys: '[TouchA]', target: outside })
          await waitUntilHidden(news)

          // Its submenu is only for the panel.
          await tap('Абітурієнту')
          await waitUntilShown(canvas.getByText('Військова кафедра'))
          await tap('Вступ до ПІБ МНТУ')
          await tap('Контакти')
          await userEvent.click(canvas.getByText('Головна'))
          await expect(followed).toEqual([
            '/entrant/courses',
            null,
            '/entrant/entrance',
            '/contact',
            '/',
          ])
        } finally {
          window.removeEventListener('click', onClick)
        }
      })

      // As screen readers do
      await step('Open submenus by clicks without a pointer', async () => {
        const home = canvas.getByRole('link', { name: 'Головна' })
        const student = canvas.getByRole('link', { name: 'Студенту' })
        const { hash } = window.location

        await userEvent.pointer({ keys: '[TouchA]', target: outside })
        home.click()
        await waitUntilShown(canvas.getByText('Новини'))
        await expect(home).toHaveAttribute('aria-expanded', 'true')

        student.click()
        await waitUntilShown(canvas.getByText('Фотоархів'))
        await expect(home).toHaveAttribute('aria-expanded', 'false')
        await expect(student).toHaveAttribute('aria-expanded', 'true')
        student.click()
        await waitUntilHidden(canvas.getByText('Фотоархів'))
        await expect(window.location.hash).toBe(hash)
      })

      await step('Switch back to a phone', async () => {
        const { page } = await import('vitest/browser')

        await page.viewport(320, 640)
        await waitFor(() => expect(panel).not.toBeVisible())
        await expect(menu).toHaveAttribute('aria-expanded', 'false')
      })
    }
  },
}
