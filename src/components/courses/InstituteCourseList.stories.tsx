import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../../.storybook/decorators'
import { InstituteCourseList } from './InstituteCourseList'

const meta = {
  component: InstituteCourseList,
  decorators: [withWideContent],
} satisfies Meta<typeof InstituteCourseList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}
