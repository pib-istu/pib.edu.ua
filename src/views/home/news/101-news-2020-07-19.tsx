import photoBox from 'components/gallery/photoBox.module.scss'
import { ArticleHeader } from 'components/ArticleHeader'
import { WithSidebar } from 'components/WithSidebar'
import photo9494 from './assets/101-news-2020-07-19/IMG_9494.JPG?url'
import photo9508 from './assets/101-news-2020-07-19/IMG_9508.JPG?url'
import photo9543 from './assets/101-news-2020-07-19/IMG_9543.JPG?url'
import photo9561 from './assets/101-news-2020-07-19/IMG_9561.JPG?url'
import photo9572 from './assets/101-news-2020-07-19/IMG_9572.JPG?url'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Захід до Міжнародного жіночого дня'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Захід до Міжнародного жіночого дня"
          href="/home/news/101-news-2020-07-19"
        />
        <p>
          5 березня 2020 року Студентський парламент спільно з навчально-
          виховним департаментом навчального закладу привітав представниць
          жіночої статі зі святом та подарував приємні емоції.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div
            className={photoBox.root}
            style={{
              height: '158px',
              width: '182px',
              margin: '0px',
            }}
          >
            <div
              style={{
                background: 'transparent',
                margin: 'auto',
                height: '140px',
                width: '162px',
              }}
            >
              <div>
                <div>
                  <div style={{ textAlign: 'center' }}>
                    <a
                      style={{
                        height: '158px',
                        width: '182px',
                        objectFit: 'cover',
                      }}
                      href={photo9494}
                    >
                      <img
                        style={{ height: '100%', width: '100%' }}
                        src={photo9494}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={photoBox.root}
            style={{
              height: '158px',
              width: '182px',
              margin: '0px',
            }}
          >
            <div
              style={{
                background: 'transparent',
                margin: 'auto',
                height: '140px',
                width: '162px',
              }}
            >
              <div>
                <div>
                  <div style={{ textAlign: 'center' }}>
                    <a
                      style={{
                        height: '158px',
                        width: '182px',
                        objectFit: 'cover',
                      }}
                      href={photo9508}
                    >
                      <img
                        style={{ height: '100%', width: '100%' }}
                        src={photo9508}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={photoBox.root}
            style={{
              height: '158px',
              width: '182px',
              margin: '0px',
            }}
          >
            <div
              style={{
                background: 'transparent',
                margin: 'auto',
                height: '140px',
                width: '162px',
              }}
            >
              <div>
                <div>
                  <div style={{ textAlign: 'center' }}>
                    <a
                      style={{
                        height: '158px',
                        width: '182px',
                        objectFit: 'cover',
                      }}
                      href={photo9543}
                    >
                      <img
                        style={{ height: '100%', width: '100%' }}
                        src={photo9543}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={photoBox.root}
            style={{
              height: '158px',
              width: '182px',
              margin: '0px',
            }}
          >
            <div
              style={{
                background: 'transparent',
                margin: 'auto',
                height: '140px',
                width: '162px',
              }}
            >
              <div>
                <div>
                  <div style={{ textAlign: 'center' }}>
                    <a
                      style={{
                        height: '158px',
                        width: '182px',
                        objectFit: 'cover',
                      }}
                      href={photo9561}
                    >
                      <img
                        style={{ height: '100%', width: '100%' }}
                        src={photo9561}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={photoBox.root}
            style={{
              height: '158px',
              width: '182px',
              margin: '0px',
            }}
          >
            <div
              style={{
                background: 'transparent',
                margin: 'auto',
                height: '140px',
                width: '162px',
              }}
            >
              <div>
                <div>
                  <div style={{ textAlign: 'center' }}>
                    <a
                      style={{
                        height: '158px',
                        width: '182px',
                        objectFit: 'cover',
                      }}
                      href={photo9572}
                    >
                      <img
                        style={{ height: '100%', width: '100%' }}
                        src={photo9572}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </WithSidebar>
  )
}
