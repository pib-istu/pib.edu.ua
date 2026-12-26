import type { FC } from 'react'

import { ApplyButton } from '../ApplyButton'
import { ActionTile } from '../ActionTile'
import styles from './AdmissionSectionFooter.module.scss'
import { AdmissionStep } from './AdmissionStep'

interface Link {
  readonly href: string
  readonly title: string
}

const RULES: readonly Link[] = [
  {
    href: '/media/docs/public-info/Правила прийому ПІБ МНТУ 2022.pdf',
    title: 'Правила прийому ПІБ МНТУ',
  },
  {
    href: 'https://istu.edu.ua/програми_вступних_випробувань',
    title: 'Програми вступних випробувань',
  },
]

interface Props {
  readonly rules?: readonly Link[]
}

/** The last steps, which are the same for all entrants */
export const AdmissionSectionFooter: FC<Props> = ({ rules = RULES }) => (
  <>
    <AdmissionStep number={4} title="Додаткова інформація:">
      <ul className={styles.list}>
        <li className={styles.rules}>
          {rules.map(({ href, title }) => (
            <div key={href} className={styles.rule}>
              <a
                href={href}
                className={`gold external ${styles.ruleLink}`}
                target="_blank"
              >
                {title}
              </a>
            </div>
          ))}
        </li>
        <ActionTile
          href="/entrant/faq"
          title="Часто запитують"
          description="Відповіді на часті запитання"
          icon="faq"
          size="medium"
        />
        <ActionTile
          href="/pib/public-info"
          title="Публічна інформація"
          icon="certificates"
          size="medium"
        />
        <ActionTile
          href="/contact"
          title="Є запитання?"
          description="Зв’яжіться з нами"
          icon="call"
          size="medium"
        />
      </ul>
      <p className={styles.benefits}>
        Найбільш активні студенти мають змогу отримати{' '}
        <span className="italic">пільги</span>
      </p>
    </AdmissionStep>
    <li className={styles.apply}>
      <ApplyButton className={styles.button} />
      <p className={styles.phone}>
        або зателефонуйте до приймальної комісії за номером
        <br />
        <a className={styles.number} href="tel:+380532508105">
          (0532) 50-81-05
        </a>
      </p>
    </li>
  </>
)
