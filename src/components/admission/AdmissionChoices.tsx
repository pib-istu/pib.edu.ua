import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionChoices.module.scss'

/** The question, its choices and the sections that they open, in the same order as the choices */
export const AdmissionChoiceGroup: FC<PropsWithChildren> = ({ children }) => (
  <div className={styles.group} data-admission-choice-group>
    {children}
  </div>
)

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
  <li className={styles.choice}>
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
      <span className={styles.change} data-admission-change>
        Змінити
      </span>
    </button>
  </li>
)
