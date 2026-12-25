import photo0001Large from '../assets/gallery/32-news-2016-06-07/large/DSC_0001.JPG?url'
import photo0001Small from '../assets/gallery/32-news-2016-06-07/small/DSC_0001.JPG?url'
import photo0040Large from '../assets/gallery/32-news-2016-06-07/large/DSC_0040.JPG?url'
import photo0040Small from '../assets/gallery/32-news-2016-06-07/small/DSC_0040.JPG?url'
import photo0043Large from '../assets/gallery/32-news-2016-06-07/large/DSC_0043.JPG?url'
import photo0043Small from '../assets/gallery/32-news-2016-06-07/small/DSC_0043.JPG?url'
import photo0048Large from '../assets/gallery/32-news-2016-06-07/large/DSC_0048.JPG?url'
import photo0048Small from '../assets/gallery/32-news-2016-06-07/small/DSC_0048.JPG?url'
import photo0057Large from '../assets/gallery/32-news-2016-06-07/large/DSC_0057.JPG?url'
import photo0057Small from '../assets/gallery/32-news-2016-06-07/small/DSC_0057.JPG?url'

export default () => {
  return (
    <div id="front_photo_wrapper">
      <div className="header">
        Останні фото:
        <br />
        <a className="link" href="/other/gallery">
          фотоархів
        </a>
      </div>
      <div className="mosaic" style={{ float: 'left', width: '121px' }}>
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0001Large}
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src={photo0001Small}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className="mosaic" style={{ float: 'left', width: '121px' }}>
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0040Large}
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src={photo0040Small}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className="mosaic" style={{ float: 'left', width: '121px' }}>
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0043Large}
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src={photo0043Small}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className="mosaic" style={{ float: 'left', width: '121px' }}>
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0048Large}
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src={photo0048Small}
            alt="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
            width={121}
            height={121}
          />
        </a>
      </div>
      <div className="mosaic" style={{ float: 'left', width: '121px' }}>
        <a
          className="shadowbox-button-rim"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href={photo0057Large}
          rel="shadowbox[PhocaGalleryRIM5385df48];options={slideshowDelay:5}"
        >
          <img
            src={photo0057Small}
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
