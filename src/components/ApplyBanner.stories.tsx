import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent, withWideContent } from '../../.storybook/decorators'
import { ApplyBanner } from './ApplyBanner'
import styles from './ApplyBanner.module.scss'

const meta = {
  component: ApplyBanner,
} satisfies Meta<typeof ApplyBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { decorators: [withContent] }

export const Phone: Story = {
  ...Default,
  globals: { viewport: { value: 'mobile1' } },
}

export const FullSize: Story = {
  args: { isFullSize: true },
  decorators: [withWideContent],
}

/** Texts of the element by the lines they are on */
const getLines = (element: Element) => {
  const lines = new Map<number, string>()
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  const range = document.createRange()

  while (walker.nextNode()) {
    const text = walker.currentNode.textContent ?? ''

    for (const [index, character] of [...text].entries()) {
      range.setStart(walker.currentNode, index)
      range.setEnd(walker.currentNode, index + 1)
      const { top } = range.getBoundingClientRect()

      lines.set(top, (lines.get(top) ?? '') + character.replace('\u00A0', ' '))
    }
  }

  return [...lines.values()].map((line) => line.trim())
}

/** The arrow leads to the button and never reaches the text, however wide the banner is */
export const Widths: Story = {
  args: { isFullSize: true },
  parameters: {
    viewport: {
      options: {
        tablet: {
          name: 'Tablet',
          styles: { width: '974px', height: '800px' },
        },
      },
    },
  },
  globals: { viewport: { value: 'tablet' } },
  play: async ({ canvas, canvasElement }) => {
    const title = canvasElement.querySelector(`.${styles.title}`)
    const arrow = canvasElement.querySelector(`.${styles.arrow}`)
    const button = canvas.getByRole('link')

    if (!title || !arrow) throw new Error('Missing parts of the banner')

    const text = document.createRange()

    text.selectNodeContents(title)

    for (const { width, place } of [
      { width: 280, place: 'none' },
      { width: 360, place: 'above' },
      { width: 440, place: 'above' },
      { width: 600, place: 'beside' },
      { width: 940, place: 'beside' },
    ]) {
      canvasElement.style.width = `${width}px`

      // The first line, then the longer text on one line or two
      await expect(getLines(title).at(-1)).toMatch(
        /^(Подай заявку на вступ )?в режимі онлайн!$/,
      )

      const textBox = text.getBoundingClientRect()
      const arrowBox = arrow.getBoundingClientRect()
      const buttonBox = button.getBoundingClientRect()

      await expect(buttonBox.right).toBeLessThanOrEqual(width)

      if (place === 'none') {
        await expect(arrowBox.width).toBe(0)
        continue
      }

      await expect(arrowBox.left).toBeGreaterThan(textBox.right)

      if (place === 'above')
        await expect(arrowBox.bottom).toBeLessThanOrEqual(buttonBox.top)
      else await expect(arrowBox.right).toBeLessThanOrEqual(buttonBox.left)
    }
  },
}
