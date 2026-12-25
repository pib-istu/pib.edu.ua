import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionStep.module.scss'

interface Props {
  readonly number: number
  readonly title: string
}

export const AdmissionStepHeader: FC<Props> = ({ number, title }) => (
  <div className={styles.root}>
    <div className={styles.number}>{number}</div>
    <h2 className={styles.title}>{title}</h2>
  </div>
)

interface AdmissionStepProps extends Props {
  readonly className?: string
}

export const AdmissionStep: FC<PropsWithChildren<AdmissionStepProps>> = ({
  className,
  children,
  ...props
}) => (
  <li className={className}>
    <AdmissionStepHeader {...props} />
    <div className={styles.content}>{children}</div>
  </li>
)
