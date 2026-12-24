import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'
import { PHOTOS } from '../../other/gallery/category/29-news-2013-08-08'

const ARTICLE = findArticle('/home/news/72-news-2013-08-08')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          8-9 серпня 2013 року в м. Казань (Росія) на{' '}
          <b>Чемпіонаті світу з підводного спорту</b> (2-і Всесвітні ігри CMAS)
          в дисципліні "Акватлон" (боротьба в ластах) команда{' '}
          <b>Центру «SEAL»</b> у складі збірної команди України завоювала
          призові місця (срібна та бронзова медалі). Єдиними призерами від
          України стали спортсмени з Центру "SEAL".
        </p>
        <p>
          Тренер команди - <b>Андрій Наумович Лінніченко</b>, доцент кафедри
          економічних дисциплін, менеджменту та безпеки підприємницької
          діяльності, проректор з організаційних питань та фінансово-економічної
          безпеки Полтавського інституту бізнесу МНТУ.
        </p>
        <p>
          <b>
            Поздоровляємо Андрія Наумовича та його команду з почесними ІІ та ІІІ
            місцями!
          </b>
        </p>
        <NewsPhotos title={ARTICLE.title} photos={PHOTOS} />
        <div style={{ clear: 'both' }}> </div>
        <p>
          Джерело:{' '}
          <a
            href="http://www.sealforce.org/ru/novosti/52-chempionat-mira-po-podvodnomu-sportu"
            className="gold external"
          >
            сайт Центру "SEAL"
          </a>
        </p>
      </div>
    </PageContent>
  )
}
