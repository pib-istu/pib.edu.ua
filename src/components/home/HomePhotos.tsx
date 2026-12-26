import type { FC } from 'react'

import photo0001Original from '../../assets/gallery/32-news-2016-06-07/DSC_0001.JPG?url'
import photo0001Preview from '../../assets/gallery/32-news-2016-06-07/DSC_0001.JPG?square-preview'
import photo0040Original from '../../assets/gallery/32-news-2016-06-07/DSC_0040.JPG?url'
import photo0040Preview from '../../assets/gallery/32-news-2016-06-07/DSC_0040.JPG?square-preview'
import photo0043Original from '../../assets/gallery/32-news-2016-06-07/DSC_0043.JPG?url'
import photo0043Preview from '../../assets/gallery/32-news-2016-06-07/DSC_0043.JPG?square-preview'
import photo0048Original from '../../assets/gallery/32-news-2016-06-07/DSC_0048.JPG?url'
import photo0048Preview from '../../assets/gallery/32-news-2016-06-07/DSC_0048.JPG?square-preview'
import photo0057Original from '../../assets/gallery/32-news-2016-06-07/DSC_0057.JPG?url'
import photo0057Preview from '../../assets/gallery/32-news-2016-06-07/DSC_0057.JPG?square-preview'
import { findArticle } from '../articles'
import styles from './HomePhotos.module.scss'

const ARTICLE = findArticle('/home/news/81-news-2016-06-07')
const PHOTOS = [
  { original: photo0001Original, preview: photo0001Preview },
  { original: photo0040Original, preview: photo0040Preview },
  { original: photo0043Original, preview: photo0043Preview },
  { original: photo0048Original, preview: photo0048Preview },
  { original: photo0057Original, preview: photo0057Preview },
]

export const HomePhotos: FC = () => {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <span className={styles.title}>Останні фото:</span>
        <a className={styles.link} href="/other/gallery">
          фотоархів
        </a>
      </div>
      <div className={styles.photos}>
        {PHOTOS.map(({ original, preview }, index) => {
          const name = `${ARTICLE.title}, фото ${index + 1}`

          return (
            <div className={styles.photo} key={original}>
              <a href={original} aria-label={name}>
                <img
                  className={styles.image}
                  src={preview}
                  alt={name}
                  width={121}
                  height={121}
                />
              </a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
