import { ActionLink } from 'components/ActionLink'
import { HomeActions } from 'components/home/HomeActions'
import { HomeBenefits } from 'components/home/HomeBenefits'
import { HomeOpinions } from 'components/home/HomeOpinions'
import { HomeNews } from 'components/home/HomeNews'
import { HomePhotos } from 'components/home/HomePhotos'
import styles from './index.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Головна'

export default () => {
  return (
    <>
      <div className={styles.main}>
        <HomeBenefits />

        <div className={styles.intro}>
          <h1 className={styles.introTitle}>«Почни життя з якісної освіти!»</h1>
          <p className={styles.introText}>
            Успішна кар'єра починається з якісного навчання. Усіх наших
            випускників об'єднує одна досягнута мета: висока зарплата, високий
            рівень життя, комфорт, безпека!
          </p>
          <p className={styles.introText}>
            Забезпечення всіх умов для здобуття молоддю якісної освіти є одним
            із пріоритетів нашого університету!
          </p>
          <p className={styles.introText}>
            Є чудовий вислів у В. О. Сухомлинського: «Ми маємо справу з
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
            <br />А це можливо лише за умови якісної освіти.
          </p>
          <p className={styles.introText}>
            Ви зараз знаходитесь на надзвичайно важливому етапі вашого
            самостійного життя - виборі майбутньої професії.
          </p>
          <div className={styles.invitation}>
            <p className={`${styles.introText} ${styles.motto}`}>
              Тож зробіть правильний вибір!
              <br />
              Обирайте навчання в Полтавському інституті бізнесу
              <br />
              Міжнародного науково-технічного університету імені академіка Юрія
              Бугая!
              <br />
            </p>
            <ActionLink
              variant="compact"
              className={styles.aboutButton}
              href="/pib/about"
              title="Дізнатися більше про ПІБ МНТУ"
            >
              Дізнатися більше
            </ActionLink>
          </div>
        </div>
      </div>

      <HomeOpinions />

      <HomeActions />
      <div className={styles.news}>
        <HomeNews />
        <HomePhotos />
      </div>
    </>
  )
}
