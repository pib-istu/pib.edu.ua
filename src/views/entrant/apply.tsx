import { HighlightLink } from 'components/HighlightLink'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import styles from './apply.module.scss'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Подати заявку на вступ'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Подати заявку на вступ</PageHeading>

      <p>Дякуємо за вибір ПІБ МНТУ!</p>
      <p>
        Для того, щоб подати заявку на вступ, будь ласка, зв'яжіться з нами
        зручним для вас способом:
      </p>

      <br className="desktop-only" />
      <br className="desktop-only" />

      <div className="center">
        <p>
          <HighlightLink href="mailto:info@pib.edu.ua?subject=Заявка%20на%20вступ">
            Написати листа
          </HighlightLink>
        </p>

        <p className={styles.call}>
          Або зателефонуйте нам за номером{' '}
          <a className={styles.phone} href="tel:+380532508178">
            (0532) 50-81-78
          </a>
        </p>
      </div>
    </PageContent>
  )
}
