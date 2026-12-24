import type { Meta, StoryObj } from '@storybook/react-vite'

import { BlogDate } from './BlogDate'

const meta = {
  component: BlogDate,
  decorators: [
    (Story) => (
      <div id="other_main">
        <div id="other_content">
          <div className="blog-item-header">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof BlogDate>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { children: '19.07.2020' },
}
