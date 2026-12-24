import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../.storybook/decorators'
import NavSide from './NavSide'
import styles from './WithSidebar.module.scss'

const meta = {
  component: NavSide,
  decorators: [
    // The menu takes no space, so without content next to it the page would cut it off
    (Story) => (
      <>
        <div className={styles.sidebar} />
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
