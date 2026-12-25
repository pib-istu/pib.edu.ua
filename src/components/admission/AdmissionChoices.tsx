import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionChoices.module.scss'

export const AdmissionChoices: FC<PropsWithChildren> = ({ children }) => (
  <ul className={styles.root}>{children}</ul>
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
  <li>
    <button
      type="button"
      className={styles.button}
      aria-expanded={false}
      aria-controls={sectionId}
      data-admission-choice
    >
      <span className={styles.label}>
        {children}
        {note && <span className={styles.note}>{note}</span>}
      </span>
    </button>
  </li>
)
