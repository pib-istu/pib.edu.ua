import type { FC } from 'react'

import type { Photo } from './Album.helpers'
import photoBox from './photoBox.module.scss'

interface Props {
  readonly title: string
  readonly photos: readonly Photo[]
}

/** Photos of an album inside a news article */
export const NewsPhotos: FC<Props> = ({ title, photos }) => (
  <div className="phocagallery">
    {photos.map(({ large, medium }) => (
      <div
        key={large}
        className={`phocagallery-box-file pgplugin1 ${photoBox.root}`}
        style={{
          height: '158px',
          width: '182px',
          margin: '0px',
        }}
      >
        <div
          className="phocagallery-box-file-first"
          style={{
            background: 'transparent',
            margin: 'auto',
            height: '140px',
            width: '162px',
          }}
        >
          <div className="phocagallery-box-file-second">
            <div className="phocagallery-box-file-third">
              <div style={{ textAlign: 'center' }}>
                <a
                  className="shadowbox-button-rim"
                  title={title}
                  href={large}
                  rel="shadowbox[PhocaGalleryPl1];options={slideshowDelay:5}"
                >
                  <img className="pg-image" src={medium} alt={title} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
)
