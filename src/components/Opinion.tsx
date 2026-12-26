import { Fragment, useId } from 'react'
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
  /** For the slider of the home page. On phones long texts fold, and `Opinion.client.ts` opens them */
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
  const textId = useId()
  const fullName = [name, ...position].join(', ')

  return (
    <div
      className={`${styles.root} ${className} ${isCompact ? styles.isCompact : ''}`}
      data-opinion
    >
      <div className={styles.bubble}>
        <div className={styles.content} id={textId} data-opinion-text>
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
        {isCompact && (
          // Only for texts that fold, so the script shows it
          <button
            type="button"
            className={styles.toggle}
            hidden
            aria-expanded={false}
            aria-controls={textId}
            data-opinion-toggle
          >
            <span className={styles.open}>Читати повністю</span>
            <span className={styles.close}>Згорнути</span>
          </button>
        )}
      </div>
      <div className={styles.photo}>
        <img className={styles.image} src={photoSrc} alt={fullName} />
      </div>
      <div className={styles.author}>
        <span>-&nbsp;</span>
        <span>
          <span className={styles.name}>{name}</span>
          {position.map((line) => (
            <Fragment key={line}>
              ,
              <br />
              {line}
            </Fragment>
          ))}
        </span>
      </div>
    </div>
  )
}
