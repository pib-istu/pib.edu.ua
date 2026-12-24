import type { FC, PropsWithChildren } from 'react'

import styles from './Slider.module.scss'

/** Fills its parent and shows one `Slide` at a time. `Slider.client.ts` moves them, and without it visitors can scroll */
export const Slider: FC<PropsWithChildren> = ({ children }) => (
  <div className={styles.root} data-slider>
    {children}
  </div>
)

export const Slide: FC<PropsWithChildren> = ({ children }) => (
  <div className={styles.slide} data-slide>
    {children}
  </div>
)
