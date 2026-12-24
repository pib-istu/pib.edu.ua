import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { showHidden } from '../../../../.storybook/play'
import { EntranceSection } from './EntranceSection'
import { EntranceTerms } from './EntranceTerms'

const meta = {
  component: EntranceSection,
  decorators: [withContent],
  args: {
    id: 'section',
    children: (
      <EntranceTerms>
        <p>
          Вступники мають право подавати документи до 5 вищих навчальних
          закладів.
        </p>
      </EntranceTerms>
    ),
  },
} satisfies Meta<typeof EntranceSection>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
