import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { InstituteCourseList } from 'components/courses/InstituteCourseList'
import { CoursesSection } from 'components/courses/CoursesSection'
import { ActionTile } from 'components/ActionTile'
import { ApplyBanner } from 'components/ApplyBanner'
import styles from './pib.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - ПІБ МНТУ'

export default () => {
  return (
    <PageContent hasSidebar={false}>
      <PageHeading>ПІБ МНТУ </PageHeading>
      <ul id="pib-buttons-top" className={styles.top}>
        <li className={`${styles.card} ${styles.about}`}>
          <a href="/pib/about" className={styles.cardLink}>
            <span className={styles.cardTitle}>Про ПІБ МНТУ</span>
          </a>
          <ul className={styles.cardLinks}>
            <li>
              <a href="/pib/about" className={styles.link}>
                <span className={styles.linkTitle}>Про ВНЗ</span>
                <br />
                <span className={styles.linkDescription}>
                  Дізнатися більше про ПІБ МНТУ
                </span>
              </a>
            </li>
            <li>
              <a href="/pib/about#history" className={styles.link}>
                <span className={styles.linkTitle}>Історія</span>
                <br />
                <span className={styles.linkDescription}>
                  Як був заснований ПІБ МНТУ
                </span>
              </a>
            </li>
          </ul>
        </li>
        <li className={styles.buttons}>
          <ul>
            <ActionTile
              href="/pib/benefits"
              title="Чому ПІБ МНТУ"
              description="Дізнайтеся про наші ключові переваги"
              className={styles.benefits}
              icon="reasons"
              size="large"
            />
            <ActionTile
              href="/pib/public-info"
              title="Публічна інформація"
              icon="certificates"
              size="large"
            />
          </ul>
        </li>
      </ul>
      <div className={styles.end} />
      <CoursesSection title="Спеціальності">
        <div className={styles.faculty}>
          <h3 className={styles.facultyName}>
            Факультет соціально-технічних наук та управління
          </h3>
        </div>
        <div className={styles.end} />
        <InstituteCourseList />
      </CoursesSection>
      <ul id="pib-buttons-bottom" className={styles.bottom}>
        <li className={`${styles.card} ${styles.college}`}>
          <a href="/business-college/about" className={styles.cardLink}>
            <span className={styles.cardTitle}>Полтавський бізнес-коледж</span>
            <span className={styles.cardDescription}>
              Полтавський бізнес-коледж Міжнародного науково-технічного
              університету імені академіка Юрія Бугая запрошує на навчання
              випускників 9-х, 11-х класів
            </span>
          </a>
        </li>
        <li className={`${styles.card} ${styles.military}`}>
          <a href="/entrant/military" className={styles.cardLink}>
            <span className={styles.cardTitle}>Військова Кафедра</span>
            <span className={styles.cardDescription}>
              Для студентів денної форми навчання ПІБ МНТУ на базі факультету
              військової підготовки Військового інституту телекомунікацій та
              інформатизації{' '}
            </span>
          </a>
        </li>
      </ul>
      <div className={styles.end} />

      <ApplyBanner isFullSize />
    </PageContent>
  )
}
