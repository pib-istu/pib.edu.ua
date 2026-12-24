import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceStep.module.scss'

interface Props {
  readonly number: number
  readonly title: string
}

export const EntranceStepHeader: FC<Props> = ({ number, title }) => (
  <div className={styles.header}>
    <div className={styles.number}>{number}</div>
    <h2 className={styles.title}>{title}</h2>
  </div>
)

interface EntranceStepProps extends Props {
  readonly className?: string
}

export const EntranceStep: FC<PropsWithChildren<EntranceStepProps>> = ({
  className,
  children,
  ...props
}) => (
  <li className={className}>
    <EntranceStepHeader {...props} />
    <div className={styles.content}>{children}</div>
  </li>
)
