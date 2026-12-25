import type { Meta, StoryObj } from '@storybook/react-vite'

import { CourseWithCode } from './CourseWithCode'
import relatedCourses from './relatedCourses.module.scss'

const meta = {
  component: CourseWithCode,
  decorators: [
    // As in the tables of related courses
    (Story) => (
      <table className={relatedCourses.table} style={{ width: '500px' }}>
        <tbody>
          <tr>
            <td className={relatedCourses.course}>
              <Story />
            </td>
            <td />
          </tr>
        </tbody>
      </table>
    ),
  ],
  args: { code: '5.05010101', children: 'Обслуговування програмних систем' },
} satisfies Meta<typeof CourseWithCode>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
