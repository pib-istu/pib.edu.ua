import { HighlightLink } from 'components/HighlightLink'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Подати заявку на вступ'

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <PageHeading>Подати заявку на вступ</PageHeading>

      <p>Дякуємо за вибір ПІБ МНТУ!</p>
      <p>
        Для того, щоб подати заявку на вступ, будь ласка, зв'яжіться з нами
        зручним для вас способом:
      </p>

      <br />
      <br />

      <div className="center">
        <p>
          <HighlightLink href="mailto:info@pib.edu.ua?subject=Заявка%20на%20вступ">
            Написати листа
          </HighlightLink>
        </p>

        <p>
          Або зателефонуйте нам за номером{' '}
          <span className="orange bold">(0532) 50-81-78</span>
        </p>
      </div>
    </PageContent>
  )
}
