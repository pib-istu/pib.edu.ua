import { Fragment } from 'react'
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
      <ul>
        <li className={styles.rules}>
          {rules.map(({ href, title }, index) => (
            <Fragment key={href}>
              {index > 0 && <br />}
              <a
                href={href}
                className={`gold external ${styles.rulesLink}`}
                target="_blank"
              >
                {title}
              </a>
            </Fragment>
          ))}
        </li>
        <ActionTile
          href="/entrant/faq"
          title="Часто запитують"
          description="Відповіді на часті запитання"
          className={styles.item}
          icon="faq"
          size="medium"
        />
        <ActionTile
          href="/pib/public-info"
          title="Публічна інформація"
          className={styles.item}
          icon="certificates"
          size="medium"
        />
        <ActionTile
          href="/contact"
          title="Є запитання?"
          description="Зв’яжіться з нами"
          className={styles.item}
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
        <span className={styles.number}>(0532) 50-81-05</span>
      </p>
    </li>
  </>
)
