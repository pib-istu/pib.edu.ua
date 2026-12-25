import { ArticleHeader } from 'components/ArticleHeader'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import photo9494 from './assets/101-news-2020-07-19/IMG_9494.JPG?url'
import preview9494 from './assets/101-news-2020-07-19/IMG_9494.JPG?whole-preview'
import photo9508 from './assets/101-news-2020-07-19/IMG_9508.JPG?url'
import preview9508 from './assets/101-news-2020-07-19/IMG_9508.JPG?whole-preview'
import photo9543 from './assets/101-news-2020-07-19/IMG_9543.JPG?url'
import preview9543 from './assets/101-news-2020-07-19/IMG_9543.JPG?whole-preview'
import photo9561 from './assets/101-news-2020-07-19/IMG_9561.JPG?url'
import preview9561 from './assets/101-news-2020-07-19/IMG_9561.JPG?whole-preview'
import photo9572 from './assets/101-news-2020-07-19/IMG_9572.JPG?url'
import preview9572 from './assets/101-news-2020-07-19/IMG_9572.JPG?whole-preview'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Захід до Міжнародного жіночого дня'

const PHOTOS = [
  { original: photo9494, preview: preview9494 },
  { original: photo9508, preview: preview9508 },
  { original: photo9543, preview: preview9543 },
  { original: photo9561, preview: preview9561 },
  { original: photo9572, preview: preview9572 },
]

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Захід до Міжнародного жіночого дня"
          href="/home/news/101-news-2020-07-19"
          level={1}
        />
        <p>
          5 березня 2020 року Студентський парламент спільно з навчально-
          виховним департаментом навчального закладу привітав представниць
          жіночої статі зі святом та подарував приємні емоції.
        </p>
        <NewsPhotos
          title="Захід до Міжнародного жіночого дня"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </WithSidebar>
  )
}
