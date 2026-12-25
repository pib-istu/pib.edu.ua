import type { FC } from 'react'

import { ActionTile } from '../ActionTile'
import styles from './CourseActions.module.scss'

export const CourseActions: FC = () => {
  return (
    <ul id="pib-course-actions" className={styles.root}>
      <ActionTile
        href="/pib/benefits"
        title="Чому ПІБ МНТУ"
        description="Про наші ключові переваги"
        className={styles.item}
        icon="reasons"
        size="small"
      />
      <ActionTile
        href="/entrant/entrance"
        title="Вступ до ПІБ МНТУ"
        description="Про процес та умови вступу"
        className={styles.item}
        icon="student"
        size="small"
      />
    </ul>
  )
}
