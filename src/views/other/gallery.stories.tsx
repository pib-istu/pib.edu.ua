import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import Gallery, { Head } from './gallery'

const meta = {
  component: Gallery,
  decorators: [
    withPage,
    // Astro adds it to `<head>`
    (Story) => (
      <>
        <Head />
        <Story />
      </>
    ),
  ],
  parameters: { site: { pathname: '/other/gallery' } },
} satisfies Meta<typeof Gallery>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
