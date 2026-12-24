import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { AdmissionTerms } from './AdmissionTerms'

const meta = {
  component: AdmissionTerms,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
  args: {
    children: (
      <p>
        Вступники мають право подавати документи до 5 вищих навчальних закладів.
      </p>
    ),
  },
} satisfies Meta<typeof AdmissionTerms>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
