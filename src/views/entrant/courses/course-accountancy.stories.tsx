import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../../.storybook/decorators'
import Course from './course-accountancy'

const meta = {
  component: Course,
  decorators: [withPage],
  parameters: { site: { pathname: '/entrant/courses/course-accountancy' } },
} satisfies Meta<typeof Course>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
