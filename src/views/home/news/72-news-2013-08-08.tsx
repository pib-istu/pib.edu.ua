// $prev_title: "ПІБ МНТУ - Полтавський інститут Бізнесу - Чемпіонат світу з  підводного спорту 2013"

import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/WithSidebar'
import { PHOTOS } from '../../other/gallery/category/29-news-2013-08-08'

export { default as Head } from 'components/GalleryLegacyStyles'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div className="item-page_blog">
        <div className="blog-item-header">
          <div className="date">08.08.2013</div>
          <h2>
            {' '}
            <a href="/home/news/72-news-2013-08-08">
              Чемпіонат світу з підводного спорту 2013
            </a>
          </h2>
          <div className="clear-both" />
        </div>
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
        <NewsPhotos
          title="Чемпіонат світу з  підводного спорту 2013"
          photos={PHOTOS}
        />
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
    </WithSidebar>
  )
}
