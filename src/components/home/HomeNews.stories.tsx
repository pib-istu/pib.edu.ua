import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import homeStyles from '../../views/index.module.scss'
import { HomeNews } from './HomeNews'

const meta = {
  component: HomeNews,
  decorators: [
    // As on the home page
    (Story) => (
      <div className={homeStyles.news}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HomeNews>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await document.fonts.ready

    for (const list of canvas.getAllByRole('list')) {
      const starts = Array.from(list.querySelectorAll('a'), (link) =>
        // Each line has its own rectangle
        Array.from(link.getClientRects(), ({ left }) => Math.round(left)),
      )

      await expect(new Set(starts.flat()).size).toBe(1)
    }
  },
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}
