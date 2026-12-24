import { Fragment } from 'react'
import type { FC } from 'react'

import { QuoteMark } from './QuoteMark'
import styles from './Opinion.module.scss'

export interface OpinionProps {
  readonly photoSrc: string
  readonly name: string
  /** Each item takes its own line */
  readonly position: readonly string[]
  readonly paragraphs: readonly string[]
  /** The longer the text, the smaller it has to be to fit into the slider of the home page */
  readonly textSize: 'large' | 'medium' | 'small' | 'smallest'
}

interface Props extends OpinionProps {
  readonly className?: string
  readonly isCompact?: boolean
}

export const Opinion: FC<Props> = ({
  photoSrc,
  name,
  position,
  paragraphs,
  textSize,
  isCompact = false,
  className = '',
}) => {
  const fullName = [name, ...position].join(', ')

  return (
    <div
      className={`${styles.root} ${className} ${isCompact ? styles.isCompact : ''}`}
    >
      <div className={styles.photo}>
        <img src={photoSrc} title={fullName} alt={fullName} />
      </div>
      <div className={styles.bubble}>
        <div className={styles.wrapper}>
          <div className={styles.content}>
            <QuoteMark />
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className={`${styles.paragraph} ${styles[textSize]}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.author}>
        {`-\u00A0${name}`}
        {position.map((line) => (
          <Fragment key={line}>
            ,
            <br />
            {`\u00A0 ${line}`}
          </Fragment>
        ))}
      </div>
      <div className={styles.end} />
    </div>
  )
}
