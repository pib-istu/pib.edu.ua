import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
import Courses from 'components/Courses'
import { CoursesSection } from 'components/CoursesSection'
import { OverlayLink } from 'components/OverlayLink'
import ReadyBanner from 'components/ReadyBanner'
import styles from './pib.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - ПІБ МНТУ'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <PageHeader>ПІБ МНТУ </PageHeader>
      <ul id="pib-buttons-top" className={styles.top}>
        <li className={styles.card}>
          <a href="/pib/about" className={`${styles.cardLink} ${styles.about}`}>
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
                  Як був заносваний ПІБ МНТУ
                </span>
              </a>
            </li>
          </ul>
        </li>
        <li className={styles.buttons}>
          <ul>
            <OverlayLink
              href="/pib/benefits"
              title="Чому ПІБ МНТУ"
              description="Дізнайтеся про наші ключові переваги"
              className={styles.benefits}
              icon="reasons"
              size="large"
            />
            <OverlayLink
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
        <Courses />
      </CoursesSection>
      <ul id="pib-buttons-bottom" className={styles.bottom}>
        <li className={styles.card}>
          <a
            href="/business-college/about"
            className={`${styles.cardLink} ${styles.college}`}
          >
            <span className={styles.cardTitle}>Полтавський бізнес-коледж</span>
            <span className={styles.cardDescription}>
              ПІБ МНТУ на базі факультету військової підготовки Військового
              інституту телекомунікацій та інформатизації Національного
            </span>
          </a>
        </li>
        <li className={styles.card}>
          <a
            href="/entrant/military"
            className={`${styles.cardLink} ${styles.military}`}
          >
            <span className={styles.cardTitle}>Військова Кафедра</span>
            <span className={styles.cardDescription}>
              Для студентів денної форми навчання ПІБ МНТУ на базі факультету
              військової підготовки Військового інституту йськової йськової{' '}
            </span>
          </a>
        </li>
      </ul>
      <div className={styles.end} />

      <ReadyBanner isFullSize />
    </WithSidebar>
  )
}
