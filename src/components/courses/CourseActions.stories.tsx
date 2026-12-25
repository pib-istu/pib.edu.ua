import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { CourseActions } from './CourseActions'

const meta = {
  component: CourseActions,
  decorators: [withContent],
} satisfies Meta<typeof CourseActions>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
