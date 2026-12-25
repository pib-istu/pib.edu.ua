import { CourseLink, CourseList } from 'components/courses/CourseList'
import { CoursesSection } from 'components/courses/CoursesSection'
import { PageHeading } from 'components/PageHeading'
import { ApplyBanner } from 'components/ApplyBanner'
import { PageContent } from 'components/layout/PageContent'
import styles from './about.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Бізнес-коледж'

export default () => {
  return (
    <PageContent hasSidebar={false}>
      <PageHeading>Полтавський бізнес-коледж </PageHeading>
      <div className={styles.content}>
        <div className={styles.intro}>
          <p className={styles.start}>
            Полтавський бізнес-коледж Міжнародного науково-технічного
            університету імені академіка Юрія Бугая
          </p>
          <p className={styles.invitation}>
            запрошує на навчання випускників 9-х, 11-х класів
          </p>
          <p className={styles.level}>
            <span className={styles.label}>
              Освітньо-кваліфікаційний рівень:
            </span>{' '}
            молодший спеціаліст.
          </p>
          <p>
            <span className={styles.label}>Форма навчання:</span> денна.
          </p>
        </div>
        <div id="benefits" className={styles.benefits}>
          <h2 className={styles.benefitsTitle}>Наші переваги:</h2>
          <div className={styles.columns}>
            <ul className="list-dots">
              <li>
                <span className="bold">престижний диплом</span>
                <br />
                диплом столичного університету на доступних фінансових умовах
              </li>
              <li>
                <span className="bold">зручна форма оплати за навчання</span>
                <br />
                плата вноситься щомісячно, договір укладається на весь період
                навчання
              </li>
            </ul>
            <div className={styles.note}>
              <p className={styles.noteText}>
                випускники коледжу зараховуються
              </p>
              <p className={`${styles.noteText} ${styles.isMain}`}>
                без вступних іспитів
              </p>
              <p className={styles.noteText}>
                на ІІ курс Міжнародного науково-технічного університету імені
                академіка Юрія Бугая
              </p>
            </div>
          </div>
        </div>
      </div>
      <CoursesSection title="Спеціальності коледжу:">
        <CourseList>
          <CourseLink
            href="/business-college/courses/course-college-law"
            code="081"
            title="Право"
          >
            Юрист — це одна з найбільш поширених, необхідних і високооплачуваних
            професій у цивілізованому суспільстві. Кожному потрібен свій юрист,
            як і свій лікар.
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-physical-education-and-sport"
            code="017"
            title="Фізична культура і спорт"
          >
            «Фізичне виховання» - складова частина системи загального виховання;
            спеціально організований процес, спрямований на зміцнення здоров'я і
            загартування організму людини, гармонійний розвиток її функцій і
            фізичних можливостей, формування важливих рухових здібностей,
            навичок і вмінь.
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-it"
            code="121"
            title="Інженерія програмного забезпечення"
          >
            Інженерія програмного забезпечення – спеціальність, спрямована на
            розробку програмних систем, які працюють надійно та ефективно,
            вартість розробки та супроводу яких є доступною і які задовольняють
            вимоги, висунуті до них замовниками. Сьогодні фахівці з інженерії
            програмного забезпечення є найбільш затребуваними на ринку праці
            серед інших фахівців з інформаційних технологій, вони беруть участь
            у розробці вітчизняних і міжнародних програмних проектів і мають
            достойну оплату своєї праці. Попит на фахівців з інженерії
            програмного забезпечення у майбутньому буде тільки зростати!
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-petroleum-engineering-and-technology"
            code="185"
            title="Нафтогазова інженерія та технології"
          >
            Жодна сировина не викликає стільки хвилювань та не приносить стільки
            прибутків, як нафта та газ, які є головними енергоносіями. Уміння
            використовувати ці ключові продукти та їх запаси, тримати в руках
            ниточки бізнесу у цих напрямках, визначає шлях до економічного
            процвітання та вибору політичної і економічної стратегії держави.
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-finance"
            code="072"
            title="Фінанси, банківська справа та страхування"
          >
            Галузь діяльності фінансиста - планування та управління фінансовими
            потоками. Головне завдання фінансиста - планувати, куди вкласти
            гроші; кому, в кого і скільки позичити; які акції придбати і як
            вигідно продати свої; вміти раціонально розпоряджатися коштами,
            знаходити шляхи зменшення витрат і збільшення прибутку, ефективно
            управляти прибутком і рентабельністю, здійснювати фінансовий
            контроль; обирати ефективні форми розрахунків та умови платежів;
            орієнтуватися в оподаткуванні, вміти захищати заощадження від
            інфляції.
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-accountancy"
            code="071"
            title="Облік і оподаткування"
          >
            У сучасних умовах облік і аудит — інструменти управління, підвищення
            ефективності господарювання, оскільки забезпечують власників і
            управлінців, фахівців інформацією про економічні процеси і явища,
            ресурси та ефективність їх використання у всіх секторах економіки.
          </CourseLink>
          <CourseLink
            href="/business-college/courses/course-college-management"
            code="073"
            title="Менеджмент"
          >
            Підготовка студентів за спеціальністю «Менеджмент» здійснюється для
            виконання ними в майбутньому організаційно-управлінської,
            комерційної, аналітичної та науково-дослідної діяльності в галузі
            менеджменту, маркетингу, соціальної активізації праці в умовах
            конкуренції та ринкових відносин на підприємствах різних форм
            господарювання.
          </CourseLink>
        </CourseList>
      </CoursesSection>
      <ApplyBanner isFullSize />
    </PageContent>
  )
}
