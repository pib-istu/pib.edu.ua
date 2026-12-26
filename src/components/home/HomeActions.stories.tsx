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

const getLeft = (element: Element) => element.getBoundingClientRect().left
const getTop = (element: Element) => element.getBoundingClientRect().top

/** On the narrowest phones all buttons still start at the edge of the texts */
export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const text = canvas.getByText('Вступ до ПІБ МНТУ')

    for (const name of [/Ознайомитись/, /Детальніше/, /Подати заявку/])
      await expect(getLeft(canvas.getByRole('link', { name }))).toBeCloseTo(
        getLeft(text),
        0,
      )
  },
}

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

/** Two columns with their buttons on one line. The last action takes a row, with its button in the second column */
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

    await expect(getLeft(help)).toBeGreaterThan(getLeft(courses))
    await expect(getTop(help)).toBeCloseTo(getTop(courses), 0)
    await expect(getLeft(apply)).toBeCloseTo(getLeft(help), 0)
  },
}
