import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withContent } from '../../../.storybook/decorators'
import { ENTRANCE_RELATED_COURSES } from '../../views/business-college/entranceRelatedCourses'
import { COLLEGE_GRADUATES_COURSES } from './institute/collegeGraduatesCourses'
import { RelatedCourses } from './RelatedCourses'

const meta = {
  component: RelatedCourses,
  decorators: [
    withContent,
    // The panel of AdmissionDetails supplies the size container on both pages
    (Story) => (
      <div style={{ containerType: 'inline-size' }}>
        <Story />
      </div>
    ),
  ],
  args: COLLEGE_GRADUATES_COURSES,
} satisfies Meta<typeof RelatedCourses>

export default meta

type Story = StoryObj<typeof meta>

export const Institute: Story = {}

export const InstitutePhone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    const barHeight = 64
    const targets = canvas.getByRole('rowheader', {
      name: /Міжнародна економіка/,
    })
    const source = canvas.getByRole('cell', { name: /Прикладна статистика/ })

    canvas
      .getByRole('table')
      .style.setProperty('--bar-height', `${barHeight}px`)
    await document.fonts.ready
    source.scrollIntoView({ block: 'start' })
    await expect(targets.getBoundingClientRect().top).toBe(barHeight)

    window.scrollBy(0, 50)
    await expect(targets.getBoundingClientRect().top).toBe(barHeight)
    window.scrollTo(0, 0)
  },
}

export const College: Story = {
  args: { ...ENTRANCE_RELATED_COURSES, hasTrailingSpace: true },
}

export const CollegePhone: Story = {
  ...College,
  globals: { viewport: { value: 'mobile1' } },
}
