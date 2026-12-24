import type { FC } from 'react'

import { Opinion } from '../Opinion'
import { OPINIONS } from '../opinions'
import { Slide, Slider } from '../Slider'
import styles from './HomeOpinions.module.scss'

export const HomeOpinions: FC = () => {
  return (
    <div id="front_opinions_wrapper" className={styles.root}>
      <div className={styles.slider} data-opinions>
        <Slider>
          {OPINIONS.map((opinion) => (
            <Slide key={opinion.name}>
              <Opinion {...opinion} isCompact />
            </Slide>
          ))}
          {/* They need the script, so it shows them */}
          <div className={styles.controls} hidden data-opinions-controls>
            <button
              type="button"
              className={styles.control}
              data-opinions-previous
              aria-label="Попередній відгук"
            />
            <button
              type="button"
              className={`${styles.control} ${styles.next}`}
              data-opinions-next
              aria-label="Наступний відгук"
            />
          </div>
        </Slider>
      </div>
      <div className={styles.aside}>
        <p className={styles.action}>
          <a className={styles.link} href="/home/reviews">
            Всі відгуки
          </a>
        </p>
        <p className={styles.action}>
          <a className={styles.link} href="/home/reviews/#comment">
            Залишити відгук
          </a>
        </p>
      </div>
    </div>
  )
}
