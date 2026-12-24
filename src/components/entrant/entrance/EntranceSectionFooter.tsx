import { Fragment } from 'react'
import type { FC } from 'react'

import { ApplyButton } from '../../ApplyButton'
import { OverlayLink } from '../../OverlayLink'
import styles from './EntranceSectionFooter.module.scss'
import { EntranceStep } from './EntranceStep'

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
export const EntranceSectionFooter: FC<Props> = ({ rules = RULES }) => (
  <>
    <EntranceStep number={4} title="Додаткова інформація:">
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
        <OverlayLink
          href="/entrant/faq"
          title="Часто запитують"
          description="Відповіді на часті запитання"
          className={styles.item}
          linkClassName={`${styles.link} ${styles.faq}`}
        />
        <OverlayLink
          href="/pib/public-info"
          title="Публічна інформація"
          className={styles.item}
          linkClassName={`${styles.link} ${styles.publicInfo}`}
        />
        <OverlayLink
          href="/contact"
          title="Є запитання?"
          description="Зв’яжіться з нами"
          className={styles.item}
          linkClassName={`${styles.link} ${styles.contact}`}
        />
      </ul>
      <p className={styles.benefits}>
        Найбільш активні студенти мають змогу отримати{' '}
        <span className="italic">пільги</span>
      </p>
    </EntranceStep>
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
