import type { Meta, StoryObj } from '@storybook/react-vite'

import { withContent } from '../../../.storybook/decorators'
import { forceHover } from '../../../.storybook/play'
import large from '../../assets/gallery/30-news-2013-09-02/large/img_3524.jpg?url'
import medium from '../../assets/gallery/30-news-2013-09-02/medium/img_3524.jpg?url'
import { Photo } from './Photo'

const meta = {
  component: Photo,
  decorators: [withContent],
  args: { photo: { large, medium }, title: 'День знань 2013' },
} satisfies Meta<typeof Photo>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) => forceHover(canvas.getByRole('link')),
}
