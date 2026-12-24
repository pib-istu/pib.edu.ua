import { PageHeading } from 'components/PageHeading'
import { SectionHeading } from 'components/SectionHeading'
import { PageContent } from 'components/layout/PageContent'
import styles from './juridical-help.module.scss'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Юридична клініка'

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <PageHeading>Юридична клініка </PageHeading>
      <div>
        <div id="intro">
          <div className={styles.icon} />
          <p className={styles.intro}>
            У 2009 році на базі Полтавського інституту бізнесу відкрилась
            юридична клініка <span className="bold">«ВАШЕ ПРАВО»</span>, в
            рамках якої студенти старших курсів під керівництвом викладацького
            складу надають безкоштовну правову допомогу населенню міста Полтави
            та області.
          </p>
        </div>
        <div className={styles.clear} />
        <div className={styles.note}>
          <p className={styles.noteText}>
            Надання консультацій для громадян в юридичній клініці «ВАШЕ ПРАВО»
            здійснюється
          </p>
          <p className={`${styles.noteText} ${styles.isMain}`}>безкоштовно</p>
          <p className={styles.noteText}>студентами старшого курсу</p>
        </div>
        <div className={styles.info}>
          <h2 className={styles.infoTitle}>графік роботи:</h2>
          <p className="center">
            понеділок-середа з 13:00 до 15:00
            <br />
            (упродовж навчального року)
          </p>
          <h2 className={styles.infoTitle}>адреса клініки:</h2>
          <p className="center">
            м. Полтава, вул. Сінна, 7<br /> кабінет 102 (І поверх)
          </p>
        </div>
        <div className={styles.clear} />
        <SectionHeading>Метою діяльності юридичної клініки є:</SectionHeading>
        <ul className="list-dots">
          <li>
            підвищення рівня практичних знань, умінь і навичок студентів
            юридичних спеціальностей;
          </li>
          <li>
            забезпечення доступу представників соціально-вразливих груп
            суспільства до правової допомоги;{' '}
          </li>
          <li>формування правової культури громадян; </li>
          <li>
            підготовка та навчання студентів у дусі дотримання й поваги до
            принципів верховенства права, справедливості і людської
            гідності;{' '}
          </li>
          <li>
            розширення співробітництва вищих навчальних закладів, що здійснюють
            підготовку фахівців-юристів, із судовими, правоохоронними органами,
            органами юстиції, державної влади і місцевого самоврядування, з
            іншими установами та організаціями;
          </li>
          <li>
            впровадження в навчальний процес елементів практичної підготовки
            студентів-правників у сфері юридичних послуг.
          </li>
        </ul>
        <SectionHeading>
          Наша юридична клініка «ВАШЕ ПРАВО» здійснює свою роботу в наступних
          напрямках:{' '}
        </SectionHeading>
        <ul className="list-dots">
          <li>консультування малозабезпечених верств населення; </li>
          <li>складання процесуальних документів; </li>
          <li>
            організація виїздів в населенні пункти Полтавської області для
            надання безкоштовної правової допомоги;{' '}
          </li>
          <li>
            проведення правороз’яснювальної роботи на підприємствах, в установах
            та організаціях області: читання лекцій, практичних семінарів,
            виступи на правові теми, участь у круглих столах.
          </li>
        </ul>
        <div className={styles.end} />
      </div>
    </PageContent>
  )
}
