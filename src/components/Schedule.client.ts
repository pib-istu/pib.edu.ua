import * as z from 'zod/mini'

import { findFileInfo } from './Files.helpers'
import styles from './Files.module.scss'

const SCHEDULE_URL = 'https://pib.edu.ua/api/schedule-files/'

/** The endpoint returns `null` when the server has no schedule folder */
const ScheduleFilesSchema = z.nullable(
  z.array(
    z.object({
      name: z.string(),
      ext: z._default(z.string(), ''),
      url: z.string(),
    }),
  ),
)

/** Must match the markup of `File` in `Files.tsx` */
const createFileItem = ({
  name,
  ext,
  url,
}: {
  name: string
  ext: string
  url: string
}) => {
  const info = findFileInfo(ext)

  const icon = document.createElement('img')

  icon.className = styles.icon ?? ''
  icon.src = info.iconSrc
  icon.alt = info.alt

  const link = document.createElement('a')

  link.className = styles.link ?? ''
  link.href = url
  link.target = '_blank'
  link.rel = 'nofollow noreferrer'
  link.textContent = name

  const item = document.createElement('li')

  item.className = styles.file ?? ''
  item.append(icon, ' ', link)
  return item
}

const loadSchedule = async (lists: NodeListOf<Element>) => {
  const response = await fetch(SCHEDULE_URL, {
    cache: 'no-cache',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  const files = ScheduleFilesSchema.parse(await response.json())

  if (!files) {
    console.error(
      'Failed to load the schedule: the server has no folder for it',
    )
    return
  }

  lists.forEach((list) => list.replaceChildren(...files.map(createFileItem)))
}

const lists = document.querySelectorAll('[data-schedule] ul')

if (lists.length > 0)
  loadSchedule(lists).catch((error) =>
    console.error('Failed to load the schedule', error),
  )
