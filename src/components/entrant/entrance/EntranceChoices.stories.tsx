import type { Meta, StoryObj } from '@storybook/react-vite'

import { forceHover } from '../../../../.storybook/play'
import { withContent } from '../../../../.storybook/decorators'
import { EntranceChoice, EntranceChoices } from './EntranceChoices'

const meta = {
  component: EntranceChoices,
  decorators: [withContent],
  args: {
    children: (
      <>
        <EntranceChoice sectionId="entrance-item1">
          Середніх загальноосвітніх навчальних закладів
        </EntranceChoice>
        <EntranceChoice
          sectionId="entrance-item2"
          note="для продовження навчання за спорідненими спеціальностями"
        >
          Вищих навчальних закладів
        </EntranceChoice>
      </>
    ),
  },
} satisfies Meta<typeof EntranceChoices>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) =>
    forceHover(
      canvas.getByRole('button', { name: /для продовження навчання/ }),
    ),
}
