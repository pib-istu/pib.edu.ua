import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { showHidden } from '../../../.storybook/play'
import { AdmissionSection } from './AdmissionSection'
import { AdmissionTerms } from './AdmissionTerms'

const meta = {
  component: AdmissionSection,
  decorators: [withContent],
  args: {
    id: 'section',
    children: (
      <AdmissionTerms>
        <p>
          Вступники мають право подавати документи до 5 вищих навчальних
          закладів.
        </p>
      </AdmissionTerms>
    ),
  },
} satisfies Meta<typeof AdmissionSection>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
