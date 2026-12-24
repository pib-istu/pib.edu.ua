import type { Meta, StoryObj } from '@storybook/react-vite'
import clsx from 'clsx'
import { userEvent } from 'storybook/test'

import Entrance from '../views/entrant/entrance'
import gallery from './Gallery.module.scss'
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

export const Album: Story = {
  args: {
    shouldShowSidebar: false,
    children: (
      <>
        <GalleryLegacyStyles />
        <div id="phocagallery-categories-detail">
          <ul className="pg-cats-cv">
            <li>
              <a className={gallery.back} href="/other/gallery">
                Фотоархів
              </a>
            </li>
          </ul>
          <div className="pg-cat-img-detail-box" style={{ width: 139 }}>
            <a
              className={gallery.album}
              href="/other/gallery/category/32-news-2016-06-07"
            >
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

export const GalleryPhoto: Story = {
  args: {
    shouldShowSidebar: false,
    children: (
      <>
        <GalleryLegacyStyles />
        <div id="phocagallery" className="pg-category-view">
          <div
            className={clsx(
              'phocagallery-box-file pg-box-image',
              gallery.photo,
            )}
            style={{ height: 158, width: 182 }}
          >
            <div
              className="phocagallery-box-file-first"
              style={{ height: 140, width: 162, margin: 'auto' }}
            >
              <img
                className="pg-image"
                src="/images/phocagallery/military/thumbs/phoca_thumb_m_SAM_1223.JPG"
                alt="Навчання на військовій кафедрі"
              />
            </div>
          </div>
        </div>
      </>
    ),
  },
}

export const GalleryPhotoHover: Story = {
  ...GalleryPhoto,
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('img'))
  },
}
