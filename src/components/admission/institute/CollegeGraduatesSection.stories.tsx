import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { showHidden } from '../../../../.storybook/play'
import { CollegeGraduatesSection } from './CollegeGraduatesSection'

const meta = {
  component: CollegeGraduatesSection,
  decorators: [withContent],
  parameters: { site: { pathname: '/entrant/entrance' } },
} satisfies Meta<typeof CollegeGraduatesSection>

export default meta

type Story = StoryObj<typeof meta>

/** With all lists open. The page opens them on click, see `entrance.stories.tsx` */
export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
