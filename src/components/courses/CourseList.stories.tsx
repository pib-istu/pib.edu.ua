import type { Meta, StoryObj } from '@storybook/react-vite'

import { withWideContent } from '../../../.storybook/decorators'
import { CourseLink, CourseList } from './CourseList'

const meta = {
  component: CourseList,
  decorators: [withWideContent],
  args: {
    children: (
      <>
        <CourseLink href="/entrant/courses/course-law" title="081 Право">
          Кожному потрібен свій юрист, як і свій лікар.
        </CourseLink>
        <CourseLink
          href="/entrant/courses/course-it"
          title="121 Інженерія програмного забезпечення"
        >
          Попит на фахівців з інженерії програмного забезпечення у майбутньому
          буде тільки зростати!
        </CourseLink>
      </>
    ),
  },
} satisfies Meta<typeof CourseList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
