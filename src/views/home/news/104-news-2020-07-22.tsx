import { ArticleHeader } from 'components/ArticleHeader'
import { findPhotos } from 'components/gallery/Album.helpers'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Вибори Голови студентської ради міста Полтави'

const PHOTOS = findPhotos(
  '104-news-2020-07-22',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/104-news-2020-07-22',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: './assets/104-news-2020-07-22',
      query: '?whole-preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    '201912055538616189244330196.jpg',
    'DSC_0150.JPG',
    'DSC_0161.JPG',
    'DSC_0164.JPG',
    'DSC_0636.JPG',
    'IMG_2725.JPG',
  ],
)

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Вибори Голови студентської ради міста Полтави"
          href="/home/news/104-news-2020-07-22"
          level={1}
        />
        <p>
          4 грудня 2019 року 15 студентів з нашого навчального закладу були
          делеговані на вибори студентського Голови м.&nbsp;Полтави, де змогли
          віддати свій голос за кандидата, який на їх думку найвідповідальніший
          і зможе гідно представляти їх інтереси на зазначеній посаді.
        </p>
        <NewsPhotos
          title="Вибори Голови студентської ради міста Полтави"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </PageContent>
  )
}
