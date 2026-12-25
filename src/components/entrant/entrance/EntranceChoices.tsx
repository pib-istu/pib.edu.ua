import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceChoices.module.scss'

export const EntranceChoices: FC<PropsWithChildren> = ({ children }) => (
  <ul>{children}</ul>
)

interface EntranceChoiceProps {
  /** ID of the section that the choice opens */
  readonly sectionId: string
  readonly note?: string
}

export const EntranceChoice: FC<PropsWithChildren<EntranceChoiceProps>> = ({
  sectionId,
  note,
  children,
}) => (
  <li className={styles.item}>
    <a
      className={`divslide2 ${styles.link} ${note ? styles.hasNote : ''}`}
      href="#"
      data-rel2={`#${sectionId}`}
    >
      {children}
      {note && (
        <>
          <br /> <span className={styles.note}>{note}</span>
        </>
      )}
    </a>
  </li>
)
