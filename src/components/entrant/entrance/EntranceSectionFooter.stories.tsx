import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { EntranceSectionFooter } from './EntranceSectionFooter'

const meta = {
  component: EntranceSectionFooter,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
} satisfies Meta<typeof EntranceSectionFooter>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
