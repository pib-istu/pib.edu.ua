import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../../.storybook/decorators'
import { CoursesSection } from './CoursesSection'

const meta = {
  component: CoursesSection,
  decorators: [withWideContent],
  args: { title: 'Спеціальності', children: 'Перелік спеціальностей' },
} satisfies Meta<typeof CoursesSection>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}
