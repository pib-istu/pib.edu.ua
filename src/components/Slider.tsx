import type { FC, PropsWithChildren, ReactNode } from 'react'

import styles from './Slider.module.scss'

interface Props {
  /** Stay in place while slides move. They need the script */
  readonly controls?: ReactNode
  /** On phones, as high as the current slide. For slides with very different heights */
  readonly isFitted?: boolean
}

/**
 * As wide as its parent. Shows one `Slide` at a time and is as high as the highest one.
 * `Slider.client.ts` moves them, and without it visitors can scroll.
 *
 * On phones visitors always scroll
 */
export const Slider: FC<PropsWithChildren<Props>> = ({
  controls,
  isFitted = false,
  children,
}) => (
  <div className={styles.root} data-slider>
    <div
      className={`${styles.frame} ${isFitted ? styles.isFitted : ''}`}
      data-slider-frame
    >
      {children}
    </div>
    {controls}
  </div>
)

export const Slide: FC<PropsWithChildren> = ({ children }) => (
  <div className={styles.slide} data-slide>
    {children}
  </div>
)
