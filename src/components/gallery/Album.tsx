import type { FC } from 'react'

import { PageHeader } from '../PageHeader'
import { WithSidebar } from '../WithSidebar'
import type { Photo } from './Album.helpers'
import styles from './Album.module.scss'
import photoBox from './photoBox.module.scss'

interface Props {
  /** The last part of the page's URL */
  readonly id: string
  readonly title: string
  /** Shown when hovering a photo. Defaults to `title` */
  readonly photoTitle?: string
  readonly photos: readonly Photo[]
  /** Name of a hidden field that Joomla added to the form. Nothing submits the form */
  readonly formToken?: string
}

export const Album: FC<Props> = ({
  id,
  title,
  photoTitle = title,
  photos,
  formToken = '2cc12984945d6dfa6af03a2f58ba8391',
}) => (
  <WithSidebar shouldShowSidebar={false}>
    <div id="phocagallery" className="pg-category-view">
      <PageHeader>{`Фотоархів - ${title}`}</PageHeader>
      <div id="pg-icons" />
      <div style={{ clear: 'both' }} />
      <div id="phocagallery-categories-detail" className={styles.back}>
        <ul>
          <li className={styles.backItem}>
            <a href="/other/gallery" className={styles.backLink}>
              До фотоархіву
            </a>
            &nbsp;
          </li>
        </ul>
      </div>
      <div className="phoca-hr" />
      {photos.map(({ large, medium }) => (
        <div
          key={large}
          className={`phocagallery-box-file pg-box-image ${photoBox.root}`}
          style={{ height: '158px', width: '182px' }}
        >
          <div
            className="phocagallery-box-file-first"
            style={{ height: '140px', width: '162px', margin: 'auto' }}
          >
            <div className="phocagallery-box-file-second">
              <div className="phocagallery-box-file-third">
                <a
                  className="shadowbox-button"
                  title={photoTitle}
                  href={large}
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img src={medium} alt="" className="pg-image" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div style={{ clear: 'both' }} />
      <div>&nbsp;</div>
      <form
        action={`https://pib.edu.ua/other/gallery/category/${id}`}
        method="post"
        name="adminForm"
      >
        <div className="pg-center">
          <div className="pagination" />
        </div>
        <input type="hidden" name="controller" defaultValue="category" />
        <input type="hidden" name={formToken} defaultValue={1} />
      </form>
    </div>
  </WithSidebar>
)
