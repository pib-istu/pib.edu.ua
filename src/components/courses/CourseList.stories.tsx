import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { withWideContent } from '../../../.storybook/decorators'
import { CourseLink, CourseList } from './CourseList'

const meta = {
  component: CourseList,
  decorators: [withWideContent],
  args: {
    children: (
      <>
        <CourseLink href="/entrant/courses/course-law" code="081" title="Право">
          Кожному потрібен свій юрист, як і свій лікар.
        </CourseLink>
        <CourseLink
          href="/entrant/courses/course-it"
          code="121"
          title="Інженерія програмного забезпечення"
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

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    await document.fonts.ready

    const name = canvas.getByText('Інженерія програмного забезпечення')
    const lines = Array.from(name.getClientRects())

    await expect(lines.length).toBeGreaterThan(1)
    for (const line of lines) {
      await expect(
        Math.abs(line.left - name.getBoundingClientRect().left),
      ).toBeLessThan(1)
    }
  },
}
