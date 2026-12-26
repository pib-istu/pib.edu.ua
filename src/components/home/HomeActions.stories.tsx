import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import styles from './HomeActions.module.scss'
import { HomeActions } from './HomeActions'

const meta = {
  component: HomeActions,
} satisfies Meta<typeof HomeActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector(`.${styles.root}`)

    if (!panel) throw new Error('Missing action panel')

    // At equal stacking levels the panel's ::after paints over the illustrations.
    const face = getComputedStyle(panel, '::after')
    const texts = panel.querySelectorAll(`.${styles.actionText}`)

    await expect(texts).toHaveLength(3)
    for (const text of texts) {
      const illustration = getComputedStyle(text, '::before')

      await expect(Number(illustration.zIndex)).toBeGreaterThan(
        Number(face.zIndex),
      )
    }
  },
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}

const getLeft = (element: Element) => element.getBoundingClientRect().left

/** Rows, where all three buttons start at the same edge as the texts */
export const Rows: Story = {
  parameters: {
    viewport: {
      options: {
        rows: {
          name: 'Rows',
          styles: { width: '600px', height: '800px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'rows' } },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('link', { name: 'Подати заявку на вступ' })

    for (const name of [/Ознайомитись/, /Детальніше/])
      await expect(getLeft(canvas.getByRole('link', { name }))).toBe(
        getLeft(button),
      )
  },
}

/** Two columns. The last action takes a row, with its button in the second column */
export const Tablet: Story = {
  parameters: {
    viewport: {
      options: {
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '800px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'tablet' } },
  play: async ({ canvas }) => {
    const courses = canvas.getByRole('link', { name: /Ознайомитись/ })
    const help = canvas.getByRole('link', { name: /Детальніше/ })
    const apply = canvas.getByRole('link', { name: 'Подати заявку на вступ' })

    const getSpace = (button: Element) =>
      button.getBoundingClientRect().top -
      (button.previousElementSibling
        ?.querySelector(`.${styles.actionText}`)
        ?.getBoundingClientRect().bottom ?? 0)

    await expect(getLeft(help)).toBeGreaterThan(getLeft(courses))
    await expect(getSpace(help)).toBeCloseTo(getSpace(courses), 0)
    await expect(getLeft(apply)).toBeCloseTo(getLeft(help), 0)
  },
}
