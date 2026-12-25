import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../../.storybook/play'
import { withContent } from '../../../.storybook/decorators'
import { AdmissionChoice, AdmissionChoices } from './AdmissionChoices'

const meta = {
  component: AdmissionChoices,
  decorators: [withContent],
  args: {
    children: (
      <>
        <AdmissionChoice sectionId="entrance-item1">
          Середніх загальноосвітніх навчальних закладів
        </AdmissionChoice>
        <AdmissionChoice
          sectionId="entrance-item2"
          note="для продовження навчання за спорідненими спеціальностями"
        >
          Вищих навчальних закладів
        </AdmissionChoice>
      </>
    ),
  },
} satisfies Meta<typeof AdmissionChoices>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) =>
    forceHover(
      canvas.getByRole('button', { name: /для продовження навчання/ }),
    ),
}
