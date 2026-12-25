import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../.storybook/decorators'
import { ColumnList, ColumnLists } from './ColumnList'

const meta = {
  component: ColumnList,
  decorators: [withContent],
  args: {
    children: (
      <>
        <li>фінансовий директор</li>
        <li>головний бухгалтер</li>
        <li>аудитор</li>
      </>
    ),
  },
} satisfies Meta<typeof ColumnList>

export default meta

type Story = StoryObj<typeof meta>

export const TwoColumns: Story = {
  render: (args) => (
    <ColumnLists>
      <ColumnList {...args} />
      <ColumnList {...args} />
    </ColumnLists>
  ),
}
