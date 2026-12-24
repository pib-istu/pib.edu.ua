import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { AdmissionStep } from './AdmissionStep'
import { AdmissionText } from './AdmissionText'

const meta = {
  component: AdmissionStep,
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
      <AdmissionText>
        Випускники вищих навчальних закладів зараховуються за результатами
        фахового вступного випробування.
      </AdmissionText>
    ),
  },
} satisfies Meta<typeof AdmissionStep>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
