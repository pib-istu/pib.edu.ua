import * as z from 'zod/mini'

import { findFileInfo } from './Files.helpers'
import styles from './Files.module.scss'

const TIMEOUT_MS = 10_000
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

const states = document.querySelectorAll<HTMLElement>('[data-schedule-state]')
const lists = document.querySelectorAll('[data-schedule] ul')

const show = (state: 'loading' | 'files' | 'empty' | 'failed') => {
  for (const element of states)
    element.hidden = element.dataset.scheduleState !== state
}

const loadSchedule = async () => {
  show('loading')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(SCHEDULE_URL, {
      cache: 'no-cache',
      signal: controller.signal,
    })

    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const files = ScheduleFilesSchema.parse(await response.json())

    if (!files) throw new Error('Missing schedule folder')

    for (const list of lists) list.replaceChildren(...files.map(createFileItem))
    show(files.length ? 'files' : 'empty')
  } catch (error) {
    if (controller.signal.aborted)
      throw new Error('Connection timeout', { cause: error })

    throw error
  } finally {
    clearTimeout(timer)
  }
}

const startLoading = () => {
  loadSchedule().catch((error) => {
    show('failed')
    console.error('Failed to load the schedule', error)
  })
}

if (lists.length) {
  // Either trigger fills both lists, including the one in the closed popup.
  if (document.querySelector('[data-schedule="page"]')) startLoading()
  else {
    // Let the top bar reveal the live region before announcing the loading state.
    document
      .querySelector('[data-schedule-button]')
      ?.addEventListener('click', () => requestAnimationFrame(startLoading), {
        once: true,
      })
  }

  for (const retry of document.querySelectorAll('[data-schedule-retry]')) {
    retry.addEventListener('click', () => {
      if (retry.closest('[hidden]')) return

      // Keep Tab inside the schedule when the retry button disappears.
      retry.closest<HTMLElement>('[data-schedule]')?.focus()
      startLoading()
    })
  }
}
