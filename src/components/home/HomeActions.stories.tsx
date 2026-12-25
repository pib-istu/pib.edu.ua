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
    const columns = panel.querySelectorAll(`.${styles.action}`)

    await expect(columns).toHaveLength(3)
    for (const column of columns) {
      const illustration = getComputedStyle(column, '::before')

      await expect(Number(illustration.zIndex)).toBeGreaterThan(
        Number(face.zIndex),
      )
    }
  },
}
