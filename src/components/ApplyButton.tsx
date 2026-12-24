import type { FC } from 'react'

import styles from './ApplyButton.module.scss'

/** The text is a part of the picture. Has no margins, so `className` sets them */
export const ApplyButton: FC<{ readonly className?: string }> = ({
  className = '',
}) => (
  <a href="/entrant/apply" className={`${styles.root} ${className}`}>
    Подати заявку на вступ
  </a>
)
