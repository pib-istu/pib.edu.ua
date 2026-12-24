import { ArticleHeader } from 'components/ArticleHeader'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import photo01 from './assets/102-news-2020-07-20/01.jpg?url'
import preview01 from './assets/102-news-2020-07-20/01.jpg?whole-preview'
import photo02 from './assets/102-news-2020-07-20/02.jpg?url'
import preview02 from './assets/102-news-2020-07-20/02.jpg?whole-preview'
import photo03 from './assets/102-news-2020-07-20/03.jpg?url'
import preview03 from './assets/102-news-2020-07-20/03.jpg?whole-preview'
import photo04 from './assets/102-news-2020-07-20/04.jpg?url'
import preview04 from './assets/102-news-2020-07-20/04.jpg?whole-preview'
import photo05 from './assets/102-news-2020-07-20/05.jpg?url'
import preview05 from './assets/102-news-2020-07-20/05.jpg?whole-preview'
import photo06 from './assets/102-news-2020-07-20/06.jpg?url'
import preview06 from './assets/102-news-2020-07-20/06.jpg?whole-preview'
import photo07 from './assets/102-news-2020-07-20/07.jpg?url'
import preview07 from './assets/102-news-2020-07-20/07.jpg?whole-preview'
import photo08 from './assets/102-news-2020-07-20/08.jpg?url'
import preview08 from './assets/102-news-2020-07-20/08.jpg?whole-preview'
import photo09 from './assets/102-news-2020-07-20/09.jpg?url'
import preview09 from './assets/102-news-2020-07-20/09.jpg?whole-preview'
import photo10 from './assets/102-news-2020-07-20/10.jpg?url'
import preview10 from './assets/102-news-2020-07-20/10.jpg?whole-preview'
import photo11 from './assets/102-news-2020-07-20/11.jpg?url'
import preview11 from './assets/102-news-2020-07-20/11.jpg?whole-preview'
import photo12 from './assets/102-news-2020-07-20/12.jpg?url'
import preview12 from './assets/102-news-2020-07-20/12.jpg?whole-preview'
import photo13 from './assets/102-news-2020-07-20/13.jpg?url'
import preview13 from './assets/102-news-2020-07-20/13.jpg?whole-preview'
import photo14 from './assets/102-news-2020-07-20/14.jpg?url'
import preview14 from './assets/102-news-2020-07-20/14.jpg?whole-preview'
import photo15 from './assets/102-news-2020-07-20/15.jpg?url'
import preview15 from './assets/102-news-2020-07-20/15.jpg?whole-preview'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Похід в Музей військових конфліктів'

const PHOTOS = [
  { original: photo01, preview: preview01 },
  { original: photo02, preview: preview02 },
  { original: photo03, preview: preview03 },
  { original: photo04, preview: preview04 },
  { original: photo05, preview: preview05 },
  { original: photo06, preview: preview06 },
  { original: photo07, preview: preview07 },
  { original: photo08, preview: preview08 },
  { original: photo09, preview: preview09 },
  { original: photo10, preview: preview10 },
  { original: photo11, preview: preview11 },
  { original: photo12, preview: preview12 },
  { original: photo13, preview: preview13 },
  { original: photo14, preview: preview14 },
  { original: photo15, preview: preview15 },
]

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Похід в Музей військових конфліктів"
          href="/home/news/102-news-2020-07-20"
          level={1}
        />
        <p>
          17 лютого 2020 року студенти Полтавського інституту бізнесу та
          Полтавського бізнес-коледжу відвідали Музей військових конфліктів.
        </p>
        <NewsPhotos
          title="Похід в Музей військових конфліктів"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </WithSidebar>
  )
}
