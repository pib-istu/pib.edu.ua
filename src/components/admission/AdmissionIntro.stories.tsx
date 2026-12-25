import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { AdmissionIntro } from './AdmissionIntro'

const meta = {
  component: AdmissionIntro,
  decorators: [withContent],
  args: {
    children:
      'На даній сторінці ви зможете знайти детальну інформацію щодо вступу.',
  },
} satisfies Meta<typeof AdmissionIntro>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
