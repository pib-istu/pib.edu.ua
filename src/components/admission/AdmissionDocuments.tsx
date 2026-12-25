import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionDocuments.module.scss'
import { AdmissionStep } from './AdmissionStep'

export const AdmissionDocuments: FC<PropsWithChildren> = ({ children }) => (
  <AdmissionStep number={3} title="Перелік документів, що необхідно надати:">
    {children}
  </AdmissionStep>
)

export const DocumentList: FC<PropsWithChildren> = ({ children }) => (
  <ul className={`list-dots ${styles.list}`}>{children}</ul>
)

export const PersonalDocumentsNote: FC = () =>
  // Prettier would join the space with the text, and the bold part would move by half a pixel
  // prettier-ignore
  <p className={styles.personal}>
    Паспорт, військовий квиток (свідоцтво) та документи, які надають право на
    пільги, абітурієнтами{' '}<span className="bold">подаються особисто</span>
  </p>

/** Who can enter without certificates of the independent assessment */
export const HealthExemption: FC = () => (
  <>
    <h3 className={styles.exemptionTitle}>
      Особи, які мають право вступу без сертифікату (сертифікатів) зовнішнього
      незалежного оцінювання
    </h3>
    <p className={styles.exemption}>
      особи із захворюваннями, зазначеними у{' '}
      <a
        href="http://zakon4.rada.gov.ua/laws/show/z0189-08"
        className="external"
      >
        Переліку захворювань
      </a>
      , затвердженому наказом МОН та МОЗ України, мають право вступу{' '}
      <b>за результатами іспиту</b> і <b>подають документи</b>, які засвідчують
      їх право на це.
    </p>
  </>
)
