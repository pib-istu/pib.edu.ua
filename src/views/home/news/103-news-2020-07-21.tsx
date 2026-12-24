import { ArticleHeader } from 'components/ArticleHeader'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import photo20191220102045 from './assets/103-news-2020-07-21/20191220_102045.jpg?url'
import preview20191220102045 from './assets/103-news-2020-07-21/20191220_102045.jpg?whole-preview'
import photo20191220102556 from './assets/103-news-2020-07-21/20191220_102556.jpg?url'
import preview20191220102556 from './assets/103-news-2020-07-21/20191220_102556.jpg?whole-preview'
import photo20191220102945 from './assets/103-news-2020-07-21/20191220_102945.jpg?url'
import preview20191220102945 from './assets/103-news-2020-07-21/20191220_102945.jpg?whole-preview'
import photo20191220103139 from './assets/103-news-2020-07-21/20191220_103139.jpg?url'
import preview20191220103139 from './assets/103-news-2020-07-21/20191220_103139.jpg?whole-preview'
import photo20191220103228 from './assets/103-news-2020-07-21/20191220_103228.jpg?url'
import preview20191220103228 from './assets/103-news-2020-07-21/20191220_103228.jpg?whole-preview'
import photo20191220103533 from './assets/103-news-2020-07-21/20191220_103533.jpg?url'
import preview20191220103533 from './assets/103-news-2020-07-21/20191220_103533.jpg?whole-preview'
import photo20191220103557 from './assets/103-news-2020-07-21/20191220_103557.jpg?url'
import preview20191220103557 from './assets/103-news-2020-07-21/20191220_103557.jpg?whole-preview'
import photo20191220103800 from './assets/103-news-2020-07-21/20191220_103800.jpg?url'
import preview20191220103800 from './assets/103-news-2020-07-21/20191220_103800.jpg?whole-preview'
import photo20191220104305 from './assets/103-news-2020-07-21/20191220_104305.jpg?url'
import preview20191220104305 from './assets/103-news-2020-07-21/20191220_104305.jpg?whole-preview'
import photo20191220104457 from './assets/103-news-2020-07-21/20191220_104457.jpg?url'
import preview20191220104457 from './assets/103-news-2020-07-21/20191220_104457.jpg?whole-preview'
import photo20191220104517 from './assets/103-news-2020-07-21/20191220_104517.jpg?url'
import preview20191220104517 from './assets/103-news-2020-07-21/20191220_104517.jpg?whole-preview'
import photo20191220104547 from './assets/103-news-2020-07-21/20191220_104547.jpg?url'
import preview20191220104547 from './assets/103-news-2020-07-21/20191220_104547.jpg?whole-preview'
import photo20191220104738 from './assets/103-news-2020-07-21/20191220_104738.jpg?url'
import preview20191220104738 from './assets/103-news-2020-07-21/20191220_104738.jpg?whole-preview'
import photo20191220104850 from './assets/103-news-2020-07-21/20191220_104850.jpg?url'
import preview20191220104850 from './assets/103-news-2020-07-21/20191220_104850.jpg?whole-preview'
import photo20191220105057 from './assets/103-news-2020-07-21/20191220_105057.jpg?url'
import preview20191220105057 from './assets/103-news-2020-07-21/20191220_105057.jpg?whole-preview'
import photo20191220105150 from './assets/103-news-2020-07-21/20191220_105150.jpg?url'
import preview20191220105150 from './assets/103-news-2020-07-21/20191220_105150.jpg?whole-preview'
import photo20191220105216 from './assets/103-news-2020-07-21/20191220_105216.jpg?url'
import preview20191220105216 from './assets/103-news-2020-07-21/20191220_105216.jpg?whole-preview'
import photo20191220105305 from './assets/103-news-2020-07-21/20191220_105305.jpg?url'
import preview20191220105305 from './assets/103-news-2020-07-21/20191220_105305.jpg?whole-preview'
import photo20191220105356 from './assets/103-news-2020-07-21/20191220_105356.jpg?url'
import preview20191220105356 from './assets/103-news-2020-07-21/20191220_105356.jpg?whole-preview'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Проведення свята для дітей в реабілітаційному центрі з ураженнями нервової системи'

const PHOTOS = [
  { original: photo20191220102045, preview: preview20191220102045 },
  { original: photo20191220102556, preview: preview20191220102556 },
  { original: photo20191220102945, preview: preview20191220102945 },
  { original: photo20191220103139, preview: preview20191220103139 },
  { original: photo20191220103228, preview: preview20191220103228 },
  { original: photo20191220103533, preview: preview20191220103533 },
  { original: photo20191220103557, preview: preview20191220103557 },
  { original: photo20191220103800, preview: preview20191220103800 },
  { original: photo20191220104305, preview: preview20191220104305 },
  { original: photo20191220104457, preview: preview20191220104457 },
  { original: photo20191220104517, preview: preview20191220104517 },
  { original: photo20191220104547, preview: preview20191220104547 },
  { original: photo20191220104738, preview: preview20191220104738 },
  { original: photo20191220104850, preview: preview20191220104850 },
  { original: photo20191220105057, preview: preview20191220105057 },
  { original: photo20191220105150, preview: preview20191220105150 },
  { original: photo20191220105216, preview: preview20191220105216 },
  { original: photo20191220105305, preview: preview20191220105305 },
  { original: photo20191220105356, preview: preview20191220105356 },
]

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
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
    </WithSidebar>
  )
}
