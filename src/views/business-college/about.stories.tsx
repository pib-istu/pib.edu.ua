import type { Meta, StoryObj } from '@storybook/react-vite'

import { withPage } from '../../../.storybook/decorators'
import CollegeAbout from './about'

const meta = {
  component: CollegeAbout,
  decorators: [withPage],
  parameters: { site: { pathname: '/business-college/about' } },
} satisfies Meta<typeof CollegeAbout>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
