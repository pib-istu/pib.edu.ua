import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionChoices.module.scss'

export const AdmissionChoices: FC<PropsWithChildren> = ({ children }) => (
  <ul>{children}</ul>
)

interface AdmissionChoiceProps {
  /** ID of the section that the choice opens */
  readonly sectionId: string
  readonly note?: string
}

export const AdmissionChoice: FC<PropsWithChildren<AdmissionChoiceProps>> = ({
  sectionId,
  note,
  children,
}) => (
  <li className={styles.root}>
    <button
      type="button"
      className={`${styles.button} ${note ? styles.hasNote : ''}`}
      aria-expanded={false}
      aria-controls={sectionId}
      data-admission-choice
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
