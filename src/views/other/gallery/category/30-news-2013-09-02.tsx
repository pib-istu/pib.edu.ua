import clsx from 'clsx'

import gallery from 'components/Gallery.module.scss'
import { WithSidebar } from 'components/WithSidebar'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - День знань 2013'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <div id="phocagallery" className="pg-category-view">
        <div id="page-header">
          <h1 className="text">Фотоархів - День знань 2013</h1>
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
                  title="День знань 2013"
                  href="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_l_img_3545.jpg"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_m_img_3545.jpg"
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
                  title="День знань 2013"
                  href="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_l_img_3541.jpg"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_m_img_3541.jpg"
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
                  title="День знань 2013"
                  href="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_l_img_3526.jpg"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_m_img_3526.jpg"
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
                  title="День знань 2013"
                  href="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_l_img_3524.jpg"
                  rel="shadowbox[PhocaGallery];options={slideshowDelay:5}"
                >
                  <img
                    src="/images/phocagallery/news_2013-09-02/thumbs/phoca_thumb_m_img_3524.jpg"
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
          action="https://pib.edu.ua/other/gallery/category/30-news-2013-09-02"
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
