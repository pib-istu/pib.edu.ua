import clsx from 'clsx'

import gallery from 'components/Gallery.module.scss'
import { WithSidebar } from 'components/WithSidebar'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Зустріч з отаманом 2010'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <div id="phocagallery" className="pg-category-view">
        <div id="page-header">
          <h1 className="text">Фотоархів - Зустріч з отаманом 2010</h1>
        </div>
        <div id="pg-icons" />
        <div style={{ clear: 'both' }} />
        <div id="phocagallery-categories-detail" className="pg-cats-cv">
          <ul>
            <li>
              <a className={gallery.back} href="/other/gallery">
                До фотоархіву
              </a>
              &nbsp;
            </li>
          </ul>
        </div>
        <div className="phoca-hr" />
        <div
          className={clsx('phocagallery-box-file pg-box-image', gallery.photo)}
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
                  title="Зустріч з отаманом 2010"
                  href="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_l_PC070032.JPG"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_m_PC070032.JPG"
                    alt=""
                    className="pg-image"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className={clsx('phocagallery-box-file pg-box-image', gallery.photo)}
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
                  title="Зустріч з отаманом 2010"
                  href="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_l_PC070031.JPG"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_m_PC070031.JPG"
                    alt=""
                    className="pg-image"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className={clsx('phocagallery-box-file pg-box-image', gallery.photo)}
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
                  title="Зустріч з отаманом 2010"
                  href="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_l_PC070030.JPG"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_m_PC070030.JPG"
                    alt=""
                    className="pg-image"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className={clsx('phocagallery-box-file pg-box-image', gallery.photo)}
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
                  title="Зустріч з отаманом 2010"
                  href="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_l_PC070029.JPG"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/archive_2010-12-07/thumbs/phoca_thumb_m_PC070029.JPG"
                    alt=""
                    className="pg-image"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div style={{ clear: 'both' }} />
        <div>&nbsp;</div>
        <form
          action="https://pib.edu.ua/other/gallery/category/22-archive-2010-12-07"
          method="post"
          name="adminForm"
        >
          <div className="pg-center">
            <div className="pagination" />
          </div>
          <input type="hidden" name="controller" defaultValue="category" />
          <input
            type="hidden"
            name="2cc12984945d6dfa6af03a2f58ba8391"
            defaultValue={1}
          />
        </form>
      </div>
    </WithSidebar>
  )
}
