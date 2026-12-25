import type { AlbumData } from 'components/gallery/Album.helpers'
import { AlbumCard } from 'components/gallery/AlbumCard'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import styles from './gallery.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів'

/** The newest albums have the highest numbers and come first */
const ALBUMS = Object.entries(
  import.meta.glob<AlbumData>('./gallery/category/*.album.ts', {
    import: 'ALBUM',
    eager: true,
  }),
)
  .map(([file, album]) => ({
    ...album,
    href: file.replace(/^\.(.*)\.album\.ts$/, '/other$1'),
  }))
  .sort((a, b) => b.href.localeCompare(a.href, undefined, { numeric: true }))

export default () => {
  return (
    <PageContent hasSidebar={false}>
      <PageHeading>Фотоархів</PageHeading>
      <div className={styles.albums}>
        {ALBUMS.map(({ href, title: albumTitle, coverSrc, photoNames }) => (
          <AlbumCard
            key={href}
            href={href}
            title={albumTitle}
            coverSrc={coverSrc}
            photoCount={photoNames.length}
          />
        ))}
      </div>
    </PageContent>
  )
}
