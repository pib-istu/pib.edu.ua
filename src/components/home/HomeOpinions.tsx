import type { FC } from 'react'

import { Opinion } from '../Opinion'
import { OPINIONS } from '../opinions'
import { Slide, Slider } from '../Slider'
import { SliderControls } from '../SliderControls'
import styles from './HomeOpinions.module.scss'

export const HomeOpinions: FC = () => {
  return (
    <div className={styles.root}>
      <div className={styles.slider} data-opinions>
        <Slider
          isFitted
          controls={
            <SliderControls
              slideNames={OPINIONS.map(({ name }) => name)}
              previousLabel="Попередній відгук"
              nextLabel="Наступний відгук"
              isAtEnd
              hasDesktopArrows
            />
          }
        >
          {OPINIONS.map((opinion) => (
            <Slide key={opinion.name}>
              <Opinion {...opinion} isCompact />
            </Slide>
          ))}
        </Slider>
      </div>
      <div className={styles.actions}>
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
