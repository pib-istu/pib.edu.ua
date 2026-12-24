import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
import ReadyBanner from 'components/ReadyBanner'
import studentsPhoto from './assets/military/students.jpg?url'
import lozaPhoto from './assets/military/loza.jpg?url'
import styles from './military.module.scss'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Військова кафедра'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <PageHeader>Військова кафедра </PageHeader>
      <a
        style={{}}
        className="thumbnail"
        href={studentsPhoto}
        rel="lightbox[11]"
        title="Студенти військової кафедри"
        target="_blank"
      >
        <img
          src={studentsPhoto}
          alt="Студенти військової кафедри"
          title="Студенти військової кафедри"
          width="200px"
          className={styles.photo}
          height={150}
        />
      </a>
      <p style={{ paddingTop: '12px' }}>
        Для студентів денної форми навчання ПІБ МНТУ на базі факультету
        військової підготовки{' '}
        <a href="http://viti.kpi.ua/" target="_blank" className="external">
          Військового інституту телекомунікацій та інформатизації
        </a>{' '}
        Національного технічного університету України «Київський політехнічний
        інститут» організовано навчання за програмою підготовки офіцерів запасу.
      </p>
      <p className={styles.training}>
        Навчання триває <span className="bold">два роки</span>.
      </p>
      <p>
        Після закінчення повного курсу військової підготовки наказом Міністра
        оборони України випускникам присвоюється військове звання{' '}
        <span className="bold">молодший лейтенант запасу</span>.
      </p>
      <div className={styles.requirements}>
        <h2 className={styles.requirementsTitle}>
          Студентам до початку конкурсного відбору необхідно:
        </h2>
        <ul className={`list-dots ${styles.requirementList}`}>
          <li>
            подати заяву на ім’я декана факультету (директора інституту) про
            бажання проходити військову підготовку;
          </li>
          <li>
            до заяви додати копію паспорта громадянина України ( перша
            сторінка), копію ідентифікаційного коду, копію приписного свідотства
            з відміткою про придатність до військової служби;
          </li>
          <li>
            пройти військово-лікарську комісію за місцем перебування на
            військовому обліку.
          </li>
        </ul>
        <p>
          Також рекомендовано ознайомитись з{' '}
          <a
            href="http://kpi.ua/vp"
            target="_blank"
            className={`external gold ${styles.link}`}
          >
            пам’яткою студенту військової підготовки
          </a>
        </p>
      </div>
      <div className={styles.portrait}>
        <a
          style={{}}
          className="thumbnail"
          href={lozaPhoto}
          rel="lightbox[11]"
          title="Голова Факультету військової підготовки, полковник Лоза Олександр Михайлович"
          target="_blank"
        >
          <img
            src={lozaPhoto}
            alt="Голова Факультету військової підготовки, полковник Лоза Олександр Михайлович"
            width="250px"
            height={187}
          />
        </a>
        <span className={styles.caption}>
          Голова Факультету військової підготовки
          <br />
          полковник <strong>Лоза Олександр Михайлович</strong>
          <span className={styles.caption} />
        </span>
      </div>
      <p>
        ВІТІ НТУУ "КПІ" є структурним підрозділом Національного технічного
        університету України "КПІ" та здійснює набір на підготовку офіцерських
        кадрів за освітньо-кваліфікаційним рівнем{' '}
        <span className="bold">"бакалавр"</span>,{' '}
        <span className="bold">"спеціаліст"</span> та{' '}
        <span className="bold">"магістр"</span>.
      </p>
      <p>
        <span className="bold">Факультет очолює:</span> полковник Лоза Олександр
        Михайлович
        <br />
        <span className="bold">Адреса:</span> вул. Московська, 45/1 (кафедри 41,
        42, 43), вул. Верхньоключова, 4 (кафедра 44, 45, 46,47, 48)
        <br />
        <span className="bold">Телефон:</span> 406-83-31 (черговий факультету)
        <br />
        <span className="bold">Офіційний сайт:</span>{' '}
        <a
          href="http://fvp.kpi.ua/"
          target="_blank"
          className={`external gold ${styles.link}`}
        >
          www.fvp.kpi.ua
        </a>
      </p>

      <ReadyBanner />
    </WithSidebar>
  )
}
