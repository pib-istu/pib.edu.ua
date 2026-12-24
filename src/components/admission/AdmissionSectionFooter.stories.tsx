import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { AdmissionSectionFooter } from './AdmissionSectionFooter'

const meta = {
  component: AdmissionSectionFooter,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
    withContent,
  ],
} satisfies Meta<typeof AdmissionSectionFooter>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
