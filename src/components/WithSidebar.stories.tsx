import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import Entrance from '../views/entrant/entrance'
import { WithSidebar } from './WithSidebar'
import GalleryLegacyStyles from './GalleryLegacyStyles'

const meta = {
  component: WithSidebar,
  decorators: [
    (Story) => (
      <div id="other_main">
        <div className="wrapper">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof WithSidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Admissions: Story = {
  parameters: {
    site: {
      pathname: '/entrant/entrance',
      clientScript: () => import('./entrant/entrance/accordions.client'),
    },
  },
  render: () => <Entrance />,
  play: async ({ canvas }) => {
    const panel = canvas.getByRole('link', { name: /для продовження навчання/ })

    await userEvent.hover(panel)
    await userEvent.click(panel)
  },
}

export const News: Story = {
  args: {
    shouldShowSidebar: false,
    children: (
      <div className="blog-item-header">
        <div className="date">2020-07-19</div>
      </div>
    ),
  },
}

export const Album: Story = {
  args: {
    shouldShowSidebar: false,
    children: (
      <>
        <GalleryLegacyStyles />
        <div id="phocagallery-categories-detail">
          <ul className="pg-cats-cv">
            <li>
              <a href="/other/gallery">Фотоархів</a>
            </li>
          </ul>
          <div className="pg-cat-img-detail-box" style={{ width: 139 }}>
            <a href="/other/gallery/category/32-news-2016-06-07">
              <img
                src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0001.JPG"
                alt="Чемпіонат з міні-футболу 2016"
              />
            </a>
          </div>
        </div>
      </>
    ),
  },
}
export const AlbumHover: Story = {
  ...Album,
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('img'))
  },
}
