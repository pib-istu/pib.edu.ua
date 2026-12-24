import { ArticleHeader } from 'components/ArticleHeader'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Запрошуємо студентів відвідати конференцію'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="07.01.2017"
          title="Запрошуємо студентів відвідати конференцію"
          href="/home/news/82-news-2017-01-07"
          level={1}
        />
        <p>До уваги студентів!</p>
        <p>
          <strong>25 лютого 2017</strong> року відбудеться практична конференція
          на тему: «Можливості самореалізації молоді на прикладах успішних
          молодих людей».
        </p>
        <p>Студенти мають нагоду:</p>
        <ul className="list-dots">
          <li>
            почути історії досягнень найуспішніших молодих людей з практичними
            порадами і рекомендаціями;
          </li>
          <li>
            взяти участь у конкурсі «Мої досягнення», призовий фонд якого
            складає <strong>20 000 грн.</strong>
          </li>
        </ul>
        <p>
          Детальна інформація на{' '}
          <a href="https://allprices.com.ua/conference/" target="_blank">
            сайті конференції
          </a>
          .
        </p>
      </div>
    </WithSidebar>
  )
}
