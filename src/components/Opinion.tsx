import type { FC, HTMLAttributes, ReactNode } from 'react'

import { QuoteMark } from './QuoteMark'
import styles from './Opinion.module.scss'

interface Props extends HTMLAttributes<HTMLDivElement> {
  readonly photoSrc: string
  readonly photoAlt: string
  readonly photoTitle?: string
  readonly author: ReactNode
  readonly isCompact?: boolean
}

export const Opinion: FC<Props> = ({
  photoSrc,
  photoAlt,
  photoTitle,
  author,
  isCompact = false,
  className = '',
  children,
  ...props
}) => (
  <div
    {...props}
    className={`${className} ${isCompact ? styles.isCompact : ''}`}
  >
    <div className={styles.photo}>
      <img src={photoSrc} title={photoTitle} alt={photoAlt} />
    </div>
    <div className={styles.bubble}>
      <div className={styles.wrapper}>
        <div className={styles.topLeft} />
        <div className={styles.edge} />
        <div className={styles.topRight} />
        <div className={styles.content}>
          <QuoteMark />
          {children}
        </div>
        <div className={styles.bottomLeft} />
        <div className={styles.edge} />
        <div className={styles.bottomRight} />
      </div>
    </div>
    <div className={styles.author}>{author}</div>
    <div className={styles.end} />
  </div>
)
