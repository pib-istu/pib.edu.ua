import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { Footer } from './Footer'

const meta = {
  component: Footer,
} satisfies Meta<typeof Footer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const phone = canvas.getByRole('link', { name: '050 15-57-774' })
    const about = canvas.getByRole('link', { name: 'Детальніше' })

    await expect(phone.getBoundingClientRect().top).toBeLessThan(
      about.getBoundingClientRect().top,
    )
    await expect(
      canvas.queryByRole('link', { name: 'Фотоархів' }),
    ).not.toBeInTheDocument()
  },
}
