import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../../.storybook/decorators'
import { showHidden } from '../../../../.storybook/play'
import { EntranceSection2 } from './EntranceSection2'

const meta = {
  component: EntranceSection2,
  decorators: [withContent],
  parameters: { site: { pathname: '/entrant/entrance' } },
} satisfies Meta<typeof EntranceSection2>

export default meta

type Story = StoryObj<typeof meta>

/** With all lists open. The page opens them on click, see `entrance.stories.tsx` */
export const Open: Story = {
  play: ({ canvasElement }) => showHidden(canvasElement),
}
