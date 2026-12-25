import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { showHidden } from '../../../.storybook/play'
import { AdmissionExemptions } from './AdmissionExemptions'

const meta = {
  component: AdmissionExemptions,
  decorators: [withContent],
  args: { id: 'exemptions' },
} satisfies Meta<typeof AdmissionExemptions>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
