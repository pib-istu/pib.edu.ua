import { ApplyButton } from 'components/ApplyButton'
import FrontOpinions from 'components/FrontOpinions'
import FrontNews from 'components/FrontNews'
import FrontPhotos from 'components/FrontPhotos'
import styles from './index.module.scss'

export default () => {
  return (
    <>
      <link
        rel="stylesheet"
        href="/modules/mod_icetabs/themes/default-white/assets/style.css"
      />
      <link
        rel="stylesheet"
        href="/modules/mod_icetabs/themes/default-black/assets/style.css"
      />

      <div className={styles.main}>
        <ul className={styles.promo}>
          <li className={styles.promoItem}>
            <a
              className={`${styles.promoLink} ${styles.quality}`}
              href="/pib/benefits/#anchor1"
            >
              <span className={styles.promoTitle}>
                Якість та
                <br />
                досвід
              </span>
              <br />
              <span className={styles.promoText}>
                Успішно надаємо якісну освіту вже понад 20-ть років
              </span>
            </a>
          </li>
          <li className={styles.promoItem}>
            <a
              className={`${styles.promoLink} ${styles.diploma}`}
              href="/pib/benefits/#anchor2"
            >
              <span className={styles.promoTitle}>
                Диплом
                <br />
                міжнародного зразка
              </span>
              <br />
              <span className={styles.promoText}>
                Відкрийте для себе шлях закордон з дипломом МНТУ
              </span>
            </a>
          </li>
          <li className={styles.promoItem}>
            <a
              className={`${styles.promoLink} ${styles.professionalism}`}
              href="/pib/benefits/#anchor3"
            >
              <span className={styles.promoTitle}>Професіоналізм</span>
              <br />
              <span className={styles.promoText}>
                Ми знаємо як зробити так, щоб наші випускники стали найкращими
              </span>
            </a>
          </li>
        </ul>
        <div id="front_info" className={styles.intro}>
          <h1 className={styles.introTitle}>«Почни життя з якісної освіти!»</h1>
          <p className={styles.introText}>
            Успішна кар'єра починається з якісного навчання. Всіх наших
            випускників об'єднує їх одна досягнута Мета: Висока зарплата,
            Високий рівень життя, Комфорт, Безпека!
          </p>
          <p className={styles.introText}>
            Забезпечення всіх умов для здобуття молоддю якісної освіти є одним
            із пріоритетів нашого університету!
          </p>
          <p className={styles.introText}>
            Є чудовий вислів у В. О. Сухомлинського : «Ми маємо справу з
            найскладнішим, неоціненним, найдорожчим, що є у житті - з людиною.
            Від нас, від нашого вміння, майстерності, мистецтва, мудрості
            залежить її життя, здоров’я, розум, характер, воля, громадянське й
            інтелектуальне обличчя».
          </p>
          <p className={styles.introText}>
            Головна мета ПІБ МНТУ - створити умови для розвитку та
            самореалізації кожної особистості як громадянина України, формувати
            покоління, здатне навчатися впродовж життя, створювати й розвивати
            цінності громадянського суспільства.
            <br />А це можливо лише при умові якісної освіти.
          </p>
          <p className={styles.introText}>
            Ви зараз знаходитесь на надзвичайно важливому етапі вашого
            самостійного життя - виборі майбутньої професії.
          </p>
          <a
            className={styles.aboutButton}
            href="/pib/about"
            title="Дізнатися більше про ПІБ МНТУ"
          >
            Дізнатися більше про ПІБ МНТУ
          </a>
          <p className={`${styles.introText} ${styles.motto}`}>
            Тож зробіть правильний вибір!
            <br />
            Обирайте навчання в Полтавському інституті бізнесу
            <br />
            Міжнародного науково-технічного університету імені академіка Юрія
            Бугая!
            <br />
          </p>
        </div>
      </div>

      <FrontOpinions />

      <div id="front_action" className={styles.actions}>
        <div className={styles.actionsWrapper}>
          <div className={styles.action}>
            <a className={styles.actionTitle} href="/pib#courses">
              Спеціальності
            </a>{' '}
            <span role="presentation"></span>
            <p className={styles.actionText}>
              Пропонуємо <span className="bold">6 спеціальностей</span>, за
              якими здійснюється підготовка фахівців у ПІБ МНТУ
            </p>
            <a className={styles.actionButton} href="/pib#courses">
              Ознайомитись
            </a>
          </div>
          <div className={`${styles.action} ${styles.juridicalHelp}`}>
            <a className={styles.actionTitle} href="/other/juridical-help">
              Юридична допомога
            </a>{' '}
            <span role="presentation"></span>
            <p className={styles.actionText}>
              Потрібна юридична допомога, але ви не маєте змоги звернутися за
              платною допомогою? Скористайтеся послугами безкоштовної юридичної
              студентської клініки!
            </p>
            <a className={styles.actionButton} href="/other/juridical-help">
              Детальніше
            </a>
          </div>
          <div className={`${styles.action} ${styles.apply}`}>
            <a className={styles.actionTitle} href="/entrant/apply">
              Бажаєш вчитися?
            </a>
            <br className={styles.actionTitleEnd} />
            <a role="presentation" className={styles.applyIcon}>
              Подати заявку на вступ до ПІБ МНТУ
            </a>
            <p className={styles.actionText}>
              Зацікавились ПІБ МНТУ?
              <br />
              Дякуємо за вибір нашого ВУЗу!
              <br />
              Розпочніть свій процес вступу до ПІБ МНТУ прямо зараз, в режимі
              онлайн:
            </p>
            <a className={styles.actionLink} href="/entrant/entrance">
              Вступ до ПІБ МНТУ
            </a>
            <span className={styles.actionArrow}>&nbsp;»</span>
            <ApplyButton className={styles.applyButton} />
          </div>
        </div>
      </div>

      <div id="front_news" className={styles.news}>
        <FrontNews />
        <FrontPhotos />
      </div>
    </>
  )
}
