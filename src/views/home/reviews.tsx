import { PageHeading } from 'components/PageHeading'
import { Opinion } from 'components/Opinion'
import { OPINIONS } from 'components/opinions'
import { PageContent } from 'components/layout/PageContent'
import styles from './reviews.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Відгуки'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Відгуки </PageHeading>
      <p>Дізнайтеся, що говорять про ПІБ МНТУ наші студенти:</p>

      <div className={styles.opinions}>
        {OPINIONS.map((opinion) => (
          <Opinion key={opinion.name} className={styles.opinion} {...opinion} />
        ))}
      </div>

      <div>
        <h2 id="comment">Відправити відгук:</h2>
        <p style={{ paddingLeft: '15px', paddingBottom: '12px' }}>
          Будь ласка, надсилайте ваші відгуки разом з фото на{' '}
          <a href="mailto:admin@pib.edu.ua" className="gold">
            admin@pib.edu.ua
          </a>{' '}
          з приміткою "Відгук для сайта".
        </p>
      </div>
    </PageContent>
  )
}
