import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import illustration from '../../views/assets/courses/law.jpg?url'
import { Course } from './Course'

const meta = {
  component: Course,
  decorators: [withContent],
  args: {
    name: 'Право',
    imageSrc: illustration,
    children: (
      <>
        <p>
          Юрист — це одна з найбільш поширених, необхідних і високооплачуваних
          професій у цивілізованому суспільстві.
        </p>
        <p>Кожному потрібен свій юрист, як і свій лікар.</p>
      </>
    ),
  },
} satisfies Meta<typeof Course>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OwnLabel: Story = { args: { label: 'спеціальність:' } }

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  args: { name: 'Фінанси, банківська справа та страхування' },
}
