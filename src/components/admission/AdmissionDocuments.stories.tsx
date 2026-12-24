import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import {
  DocumentList,
  AdmissionDocuments,
  HealthExemption,
  PersonalDocumentsNote,
} from './AdmissionDocuments'

const meta = {
  component: AdmissionDocuments,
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
      <>
        <DocumentList>
          <li>6 фотокарток 3х4</li>
          <li>Ідентифікаційний номер (дві копії)</li>
        </DocumentList>
        <PersonalDocumentsNote />
        <HealthExemption />
      </>
    ),
  },
} satisfies Meta<typeof AdmissionDocuments>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
