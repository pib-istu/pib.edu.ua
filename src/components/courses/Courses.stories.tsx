import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../../.storybook/decorators'
import Courses from './Courses'

const meta = {
  component: Courses,
  decorators: [withWideContent],
} satisfies Meta<typeof Courses>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
