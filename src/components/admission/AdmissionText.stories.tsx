import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { AdmissionText } from './AdmissionText'

const meta = {
  component: AdmissionText,
  decorators: [withContent],
  args: {
    children:
      'Випускники вищих навчальних закладів зараховуються за результатами фахового вступного випробування.',
  },
} satisfies Meta<typeof AdmissionText>

export default meta

type Story = StoryObj<typeof meta>

/** The second one has a gap above */
export const Default: Story = {
  render: (args) => (
    <>
      <AdmissionText {...args} />
      <AdmissionText {...args} hasGap />
    </>
  ),
}
