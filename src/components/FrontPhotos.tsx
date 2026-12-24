import clsx from 'clsx'

import chevron from './Chevron.module.scss'
import styles from './FrontPhotos.module.scss'

export default () => {
  return (
    <div id="front_photo_wrapper">
      <div className="header">
        Останні фото:
        <br />
        <a className={clsx('link', chevron.root)} href="/other/gallery">
          фотоархів
        </a>
      </div>
      <div
        className={clsx('mosaic', styles.photo)}
        style={{ float: 'left', width: '121px' }}
      >
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_l_DSC_0001.JPG"
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0001.JPG"
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div
        className={clsx('mosaic', styles.photo)}
        style={{ float: 'left', width: '121px' }}
      >
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_l_DSC_0040.JPG"
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0040.JPG"
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div
        className={clsx('mosaic', styles.photo)}
        style={{ float: 'left', width: '121px' }}
      >
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_l_DSC_0043.JPG"
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0043.JPG"
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div
        className={clsx('mosaic', styles.photo)}
        style={{ float: 'left', width: '121px' }}
      >
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_l_DSC_0048.JPG"
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0048.JPG"
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div
        className={clsx('mosaic', styles.photo)}
        style={{ float: 'left', width: '121px' }}
      >
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_l_DSC_0057.JPG"
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src="/images/phocagallery/news_2016-06-07/thumbs/phoca_thumb_s_DSC_0057.JPG"
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div style={{ clear: 'both' }} />
    </div>
  )
}
