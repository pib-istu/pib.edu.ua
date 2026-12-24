import { ArticleHeader } from 'components/ArticleHeader'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import photo201912055538616189244330196 from './assets/104-news-2020-07-22/201912055538616189244330196.jpg?url'
import preview201912055538616189244330196 from './assets/104-news-2020-07-22/201912055538616189244330196.jpg?whole-preview'
import photo0150 from './assets/104-news-2020-07-22/DSC_0150.JPG?url'
import preview0150 from './assets/104-news-2020-07-22/DSC_0150.JPG?whole-preview'
import photo0161 from './assets/104-news-2020-07-22/DSC_0161.JPG?url'
import preview0161 from './assets/104-news-2020-07-22/DSC_0161.JPG?whole-preview'
import photo0164 from './assets/104-news-2020-07-22/DSC_0164.JPG?url'
import preview0164 from './assets/104-news-2020-07-22/DSC_0164.JPG?whole-preview'
import photo0636 from './assets/104-news-2020-07-22/DSC_0636.JPG?url'
import preview0636 from './assets/104-news-2020-07-22/DSC_0636.JPG?whole-preview'
import photo2725 from './assets/104-news-2020-07-22/IMG_2725.JPG?url'
import preview2725 from './assets/104-news-2020-07-22/IMG_2725.JPG?whole-preview'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Вибори Голови студентської ради міста Полтави'

const PHOTOS = [
  {
    original: photo201912055538616189244330196,
    preview: preview201912055538616189244330196,
  },
  { original: photo0150, preview: preview0150 },
  { original: photo0161, preview: preview0161 },
  { original: photo0164, preview: preview0164 },
  { original: photo0636, preview: preview0636 },
  { original: photo2725, preview: preview2725 },
]

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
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
    </WithSidebar>
  )
}
