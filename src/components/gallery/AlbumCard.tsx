import type { FC } from 'react'

import styles from './AlbumCard.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly coverSrc: string
  readonly photoCount: number
}

/** Link to an album. Classes without a module belong to legacy styles of the gallery */
export const AlbumCard: FC<Props> = ({ href, title, coverSrc, photoCount }) => (
  <div className={`pg-cats-box-float ${styles.root}`}>
    <div className="pg-cat-img-detail small">
      <div className="pg-cat-img-detail-box">
        <table style={{ border: '0' }} cellPadding={0} cellSpacing={0}>
          <tbody>
            <tr>
              <td style={{ width: '139px', textAlign: 'center' }}>
                <a href={href} className={styles.cover}>
                  <img src={coverSrc} alt={title} />
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ marginRight: '5px', marginLeft: '159px' }}>
        <div style={{ paddingTop: '5px' }}>
          <a href={href} className={`category ${styles.title}`}>
            {title}
          </a>{' '}
          <span className={`small ${styles.count}`}>{`(${photoCount})`}</span>
        </div>
      </div>
    </div>
  </div>
)
