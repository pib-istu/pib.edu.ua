import { ArticleHeader } from 'components/ArticleHeader'
import { findPhotos } from 'components/gallery/Album.helpers'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Акредитація спеціальності «Розробка програмного забезпечення»'

const SCANS = findPhotos(
  '80-news-2016-06-24',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/80-news-2016-06-24',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: './assets/80-news-2016-06-24',
      query: '?whole-preview',
      import: 'default',
      eager: true,
    }),
  },
  Array.from({ length: 21 }, (_, i) => `scan-${i + 1}.jpg`),
)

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
