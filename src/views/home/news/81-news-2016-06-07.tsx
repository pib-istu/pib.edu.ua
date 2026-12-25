// $prev_title: "ПІБ МНТУ - Полтавський інститут Бізнесу - Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"

import { ArticleHeader } from 'components/ArticleHeader'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import { PHOTOS } from '../../other/gallery/category/32-news-2016-06-07'

export { default as Head } from 'components/GalleryLegacyStyles'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="07.06.2016"
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          href="/home/news/81-news-2016-06-07"
        />
        <p>
          7 червня 2016 року пройшов чемпіонат з міні-футболу на кубок ректора
          Полтавського інституту бізнесу.
        </p>
        <p>
          Активну участь у змаганнях прийняли студенти всіх спеціальностей
          навчального закладу.
        </p>
        <p>
          Перемогла на чемпіонаті команда у складі <b>Д. Мандриченка</b>,{' '}
          <b>О. Косяка</b>, <b>А. Пальохи</b>, <b>Д. Васильєва</b>,{' '}
          <b>С. Лошкарьова</b>.
        </p>
        <p>Вітаємо переможців!</p>
        <NewsPhotos
          title="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
      </div>
    </WithSidebar>
  )
}
