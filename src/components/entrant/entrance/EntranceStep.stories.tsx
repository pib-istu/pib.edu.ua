import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { EntranceStep } from './EntranceStep'

const meta = {
  component: EntranceStep,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
  args: {
    number: 2,
    title: 'Умови вступу:',
    children: (
      <p>
        Випускники вищих навчальних закладів зараховуються за результатами
        фахового вступного випробування.
      </p>
    ),
  },
} satisfies Meta<typeof EntranceStep>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
