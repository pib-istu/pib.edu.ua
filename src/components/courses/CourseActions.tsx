import type { FC } from 'react'

import { ActionTile } from '../ActionTile'
import styles from './CourseActions.module.scss'

export const CourseActions: FC = () => {
  return (
    <ul className={styles.root}>
      <ActionTile
        href="/pib/benefits"
        title="Чому ПІБ МНТУ"
        description="Про наші ключові переваги"
        icon="reasons"
        size="small"
      />
      <ActionTile
        href="/entrant/entrance"
        title="Вступ до ПІБ МНТУ"
        description="Про процес та умови вступу"
        icon="student"
        size="small"
      />
    </ul>
  )
}
