import type { FC } from 'react'

import styles from './SliderControls.module.scss'

interface Props {
  /** One for every slide, in their order */
  readonly slideNames: readonly string[]
  readonly previousLabel: string
  readonly nextLabel: string
  /** At the right on phones, with a link on the left. In wider windows, in the middle as usual */
  readonly isAtEnd?: boolean
  /** On desktop, only the arrows stay, over the slider. Otherwise nothing does */
  readonly hasDesktopArrows?: boolean
}

/** Arrows with dots between them, for `controls` of `Slider`. They need the script, so without it only their place is there */
export const SliderControls: FC<Props> = ({
  slideNames,
  previousLabel,
  nextLabel,
  isAtEnd = false,
  hasDesktopArrows = false,
}) => (
  <div
    className={`${styles.root} ${isAtEnd ? styles.isAtEnd : ''} ${hasDesktopArrows ? styles.hasDesktopArrows : ''}`}
  >
    <button
      type="button"
      className={styles.arrow}
      aria-label={previousLabel}
      data-slider-previous
    />
    <div className={styles.dots}>
      {slideNames.map((name, index) => (
        <button
          key={name}
          type="button"
          className={styles.dot}
          aria-label={name}
          aria-current={index === 0}
          data-slider-dot
        />
      ))}
    </div>
    <button
      type="button"
      className={`${styles.arrow} ${styles.next}`}
      aria-label={nextLabel}
      data-slider-next
    />
  </div>
)
