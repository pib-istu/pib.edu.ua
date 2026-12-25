import type { FC, PropsWithChildren, ReactNode } from 'react'

import styles from './Slider.module.scss'

interface Props {
  /** Stay in place while slides move. They need the script */
  readonly controls?: ReactNode
}

/**
 * As wide as its parent. Shows one `Slide` at a time and is as high as the highest one.
 * `Slider.client.ts` moves them, and without it visitors can scroll.
 *
 * On phones visitors always scroll. It's as high as the first slide until the script makes it as high as the current one
 */
export const Slider: FC<PropsWithChildren<Props>> = ({
  controls,
  children,
}) => (
  <div className={styles.root} data-slider>
    <div className={styles.frame} data-slider-frame>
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
