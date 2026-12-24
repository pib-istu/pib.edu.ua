import { ArticleHeader } from 'components/ArticleHeader'
import { findPhotos } from 'components/gallery/Album.helpers'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Проведення свята для дітей в реабілітаційному центрі з ураженнями нервової системи'

const PHOTOS = findPhotos(
  '103-news-2020-07-21',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/103-news-2020-07-21',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: './assets/103-news-2020-07-21',
      query: '?whole-preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    '20191220_102045.jpg',
    '20191220_102556.jpg',
    '20191220_102945.jpg',
    '20191220_103139.jpg',
    '20191220_103228.jpg',
    '20191220_103533.jpg',
    '20191220_103557.jpg',
    '20191220_103800.jpg',
    '20191220_104305.jpg',
    '20191220_104457.jpg',
    '20191220_104517.jpg',
    '20191220_104547.jpg',
    '20191220_104738.jpg',
    '20191220_104850.jpg',
    '20191220_105057.jpg',
    '20191220_105150.jpg',
    '20191220_105216.jpg',
    '20191220_105305.jpg',
    '20191220_105356.jpg',
  ],
)

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Проведення свята для дітей в реабілітаційному центрі з ураженнями нервової системи"
          href="/home/news/103-news-2020-07-21"
          level={1}
        />
        <p>
          20 грудня 2019 року Студентський парламент та студенти ПІБ МНТУ
          провели святковий захід до Дня Святого Миколая для дітей з різними
          вадами здоров’я. Студенти підготували для дітей новорічну казку,
          конкурси, хороводи. Студенти отримали моральне задоволення від
          проведеного заходу, а діти були вдячні за цікаве свято та подарунки
          від Святого Миколая.
        </p>
        <NewsPhotos
          title="Проведення свята для дітей в реабілітаційному центрі з ураженнями нервової системи"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </PageContent>
  )
}
