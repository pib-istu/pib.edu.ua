import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../../.storybook/decorators'
import Article, { Head } from './73-news-2013-09-02'

const meta = {
  component: Article,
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
  parameters: { site: { pathname: '/home/news/73-news-2013-09-02' } },
} satisfies Meta<typeof Article>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
