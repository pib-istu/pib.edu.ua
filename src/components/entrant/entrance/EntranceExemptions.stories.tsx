import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { showHidden } from '../../../../.storybook/play'
import { EntranceExemptions } from './EntranceExemptions'

const meta = {
  component: EntranceExemptions,
  decorators: [withContent],
  args: { id: 'exemptions' },
} satisfies Meta<typeof EntranceExemptions>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
