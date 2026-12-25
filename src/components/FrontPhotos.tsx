import photo0001Original from '../assets/gallery/32-news-2016-06-07/DSC_0001.JPG?url'
import photo0001Preview from '../assets/gallery/32-news-2016-06-07/DSC_0001.JPG?square-preview'
import photo0040Original from '../assets/gallery/32-news-2016-06-07/DSC_0040.JPG?url'
import photo0040Preview from '../assets/gallery/32-news-2016-06-07/DSC_0040.JPG?square-preview'
import photo0043Original from '../assets/gallery/32-news-2016-06-07/DSC_0043.JPG?url'
import photo0043Preview from '../assets/gallery/32-news-2016-06-07/DSC_0043.JPG?square-preview'
import photo0048Original from '../assets/gallery/32-news-2016-06-07/DSC_0048.JPG?url'
import photo0048Preview from '../assets/gallery/32-news-2016-06-07/DSC_0048.JPG?square-preview'
import photo0057Original from '../assets/gallery/32-news-2016-06-07/DSC_0057.JPG?url'
import photo0057Preview from '../assets/gallery/32-news-2016-06-07/DSC_0057.JPG?square-preview'
import styles from './FrontPhotos.module.scss'

export default () => {
  return (
    <div id="front_photo_wrapper" className={styles.root}>
      <div className={styles.header}>
        Останні фото:
        <br />
        <a className={styles.link} href="/other/gallery">
          фотоархів
        </a>
      </div>
      <div className={styles.photo}>
        <a
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0001Original}
        >
          <img
            src={photo0001Preview}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className={styles.photo}>
        <a
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0040Original}
        >
          <img
            src={photo0040Preview}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className={styles.photo}>
        <a
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0043Original}
        >
          <img
            src={photo0043Preview}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className={styles.photo}>
        <a
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0048Original}
        >
          <img
            src={photo0048Preview}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className={styles.photo}>
        <a
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0057Original}
        >
          <img
            src={photo0057Preview}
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
