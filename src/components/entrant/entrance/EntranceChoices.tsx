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
    <button
      type="button"
      className={`${styles.button} ${note ? styles.hasNote : ''}`}
      aria-expanded={false}
      aria-controls={sectionId}
      data-entrance-choice
    >
      <span className={styles.label}>
        {children}
        {note && (
          <>
            <br /> <span className={styles.note}>{note}</span>
          </>
        )}
      </span>
    </button>
  </li>
)
