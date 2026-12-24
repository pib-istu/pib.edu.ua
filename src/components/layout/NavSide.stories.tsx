import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../../.storybook/play'
import { withPage } from '../../../.storybook/decorators'
import { NavSide } from './NavSide'
import styles from './PageContent.module.scss'

const meta = {
  component: NavSide,
  decorators: [
    // The menu takes no space, so without content next to it the page would cut it off
    (Story) => (
      <>
        <Story />
        <div
          className={`${styles.content} ${styles.hasSidebar}`}
          style={{ height: '500px' }}
        />
      </>
    ),
    withPage,
  ],
} satisfies Meta<typeof NavSide>

export default meta

type Story = StoryObj<typeof meta>

export const Section: Story = {
  parameters: { site: { pathname: '/pib/about' } },
}

export const NestedSection: Story = {
  parameters: { site: { pathname: '/entrant/courses/course-it' } },
}

export const LongLinks: Story = {
  parameters: { site: { pathname: '/entrant/entrance' } },
}

export const Default: Story = {
  parameters: { site: { pathname: '/home/news' } },
}

export const Hover: Story = {
  ...Default,
  play: ({ canvas }) => {
    const link = canvas.getAllByRole('link')[1]

    if (!link) throw new Error('Second link missing')

    forceHover(link)
  },
}
export const Focus: Story = {
  ...Default,
  play: ({ canvas }) => {
    const link = canvas.getAllByRole('link')[1]

    if (!link) throw new Error('Second link missing')

    link.focus()
  },
}

export const ActiveHover: Story = {
  ...Default,
  play: ({ canvas }) => {
    forceHover(canvas.getByRole('link', { current: 'page' }))
  },
}
export const ActiveFocus: Story = {
  ...Default,
  play: ({ canvas }) => canvas.getByRole('link', { current: 'page' }).focus(),
}
