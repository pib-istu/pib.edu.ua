import { ArticleHeader } from 'components/ArticleHeader'
import { WithSidebar } from 'components/WithSidebar'
import scan1 from './assets/80-news-2016-06-24/scan-1.jpg?url'
import preview1 from './assets/80-news-2016-06-24/scan-1.jpg?whole-preview'
import scan2 from './assets/80-news-2016-06-24/scan-2.jpg?url'
import preview2 from './assets/80-news-2016-06-24/scan-2.jpg?whole-preview'
import scan3 from './assets/80-news-2016-06-24/scan-3.jpg?url'
import preview3 from './assets/80-news-2016-06-24/scan-3.jpg?whole-preview'
import scan4 from './assets/80-news-2016-06-24/scan-4.jpg?url'
import preview4 from './assets/80-news-2016-06-24/scan-4.jpg?whole-preview'
import scan5 from './assets/80-news-2016-06-24/scan-5.jpg?url'
import preview5 from './assets/80-news-2016-06-24/scan-5.jpg?whole-preview'
import scan6 from './assets/80-news-2016-06-24/scan-6.jpg?url'
import preview6 from './assets/80-news-2016-06-24/scan-6.jpg?whole-preview'
import scan7 from './assets/80-news-2016-06-24/scan-7.jpg?url'
import preview7 from './assets/80-news-2016-06-24/scan-7.jpg?whole-preview'
import scan8 from './assets/80-news-2016-06-24/scan-8.jpg?url'
import preview8 from './assets/80-news-2016-06-24/scan-8.jpg?whole-preview'
import scan9 from './assets/80-news-2016-06-24/scan-9.jpg?url'
import preview9 from './assets/80-news-2016-06-24/scan-9.jpg?whole-preview'
import scan10 from './assets/80-news-2016-06-24/scan-10.jpg?url'
import preview10 from './assets/80-news-2016-06-24/scan-10.jpg?whole-preview'
import scan11 from './assets/80-news-2016-06-24/scan-11.jpg?url'
import preview11 from './assets/80-news-2016-06-24/scan-11.jpg?whole-preview'
import scan12 from './assets/80-news-2016-06-24/scan-12.jpg?url'
import preview12 from './assets/80-news-2016-06-24/scan-12.jpg?whole-preview'
import scan13 from './assets/80-news-2016-06-24/scan-13.jpg?url'
import preview13 from './assets/80-news-2016-06-24/scan-13.jpg?whole-preview'
import scan14 from './assets/80-news-2016-06-24/scan-14.jpg?url'
import preview14 from './assets/80-news-2016-06-24/scan-14.jpg?whole-preview'
import scan15 from './assets/80-news-2016-06-24/scan-15.jpg?url'
import preview15 from './assets/80-news-2016-06-24/scan-15.jpg?whole-preview'
import scan16 from './assets/80-news-2016-06-24/scan-16.jpg?url'
import preview16 from './assets/80-news-2016-06-24/scan-16.jpg?whole-preview'
import scan17 from './assets/80-news-2016-06-24/scan-17.jpg?url'
import preview17 from './assets/80-news-2016-06-24/scan-17.jpg?whole-preview'
import scan18 from './assets/80-news-2016-06-24/scan-18.jpg?url'
import preview18 from './assets/80-news-2016-06-24/scan-18.jpg?whole-preview'
import scan19 from './assets/80-news-2016-06-24/scan-19.jpg?url'
import preview19 from './assets/80-news-2016-06-24/scan-19.jpg?whole-preview'
import scan20 from './assets/80-news-2016-06-24/scan-20.jpg?url'
import preview20 from './assets/80-news-2016-06-24/scan-20.jpg?whole-preview'
import scan21 from './assets/80-news-2016-06-24/scan-21.jpg?url'
import preview21 from './assets/80-news-2016-06-24/scan-21.jpg?whole-preview'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Акредитація спеціальності «Розробка програмного забезпечення»'

const SCANS = [
  { original: scan1, preview: preview1 },
  { original: scan2, preview: preview2 },
  { original: scan3, preview: preview3 },
  { original: scan4, preview: preview4 },
  { original: scan5, preview: preview5 },
  { original: scan6, preview: preview6 },
  { original: scan7, preview: preview7 },
  { original: scan8, preview: preview8 },
  { original: scan9, preview: preview9 },
  { original: scan10, preview: preview10 },
  { original: scan11, preview: preview11 },
  { original: scan12, preview: preview12 },
  { original: scan13, preview: preview13 },
  { original: scan14, preview: preview14 },
  { original: scan15, preview: preview15 },
  { original: scan16, preview: preview16 },
  { original: scan17, preview: preview17 },
  { original: scan18, preview: preview18 },
  { original: scan19, preview: preview19 },
  { original: scan20, preview: preview20 },
  { original: scan21, preview: preview21 },
]

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="24.06.2016"
          title="Акредитація спеціальності «Розробка програмного забезпечення»"
          href="/home/news/80-news-2016-06-24"
          level={1}
        />
        <p>
          В Полтавському бізнес-коледжі у період з 21 по 23 червня працювала
          експертна комісія щодо акредитаційної експертизи зі спеціальності
          5.05010301 «Розробка програмного забезпечення».
        </p>
        <p>
          За підсумками роботи експертна комісія зробила висновок про можливість
          акредитації даної спеціальності з освітньо-кваліфікаційним рівнем
          "молодший спеціаліст".
        </p>
        {SCANS.map(({ original, preview }, index) => (
          <a
            key={original}
            href={original}
            title={`Висновки експертної комісії, сторінка ${index + 1}`}
            target="_blank"
          >
            <img
              src={preview}
              alt={`Висновки експертної комісії, сторінка ${index + 1}`}
              width={155}
              height={213}
            />
          </a>
        ))}
      </div>
    </WithSidebar>
  )
}
