import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { MobileBar } from './MobileBar'
import { SiteHeader } from './SiteHeader'

const meta = {
  component: MobileBar,
  args: { menuId: 'menu' },
  parameters: {
    viewport: {
      options: {
        phone: {
          name: 'Phone',
          styles: { width: '390px', height: '844px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'phone' } },
} satisfies Meta<typeof MobileBar>

export default meta

type Story = StoryObj<typeof meta>

export const WithoutScript: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'На головну' })).toBeVisible()
    await expect(canvas.queryByRole('button')).toBeNull()
  },
}

export const Menu: Story = {
  parameters: { site: { hasClientScript: true } },
  render: () => <SiteHeader />,
  play: async ({ canvas, step }) => {
    const menu = canvas.getByRole('button', { name: 'Відкрити меню' })

    await userEvent.click(menu)
    await expect(canvas.getByRole('link', { name: 'Головна' })).toHaveFocus()
    await expect(
      canvas.queryByRole('button', { expanded: true, name: /Сторінки/ }),
    ).toBeNull()
    await userEvent.tab({ shift: true })
    await expect(menu).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(menu).toHaveFocus()

    // Only the browser test runner can resize the story's viewport.
    if ('__vitest_browser__' in window) {
      await step('Wrap the name before its last two words', async () => {
        const { page } = await import('vitest/browser')
        const end = canvas.getByText('інститут бізнесу')
        const start = document.createRange()

        start.selectNode(end.previousSibling ?? end)

        for (const { width, isOneLine } of [
          { width: 320, isOneLine: false },
          { width: 390, isOneLine: false },
          { width: 480, isOneLine: true },
        ]) {
          await page.viewport(width, 844)
          await expect(
            end.getBoundingClientRect().top -
              start.getBoundingClientRect().top <
              5,
          ).toBe(isOneLine)
        }
      })
    }
  },
}
