import type { FC } from 'react'

import { Files } from './Files'

/** Renders an empty list: only the server knows the files, so `Schedule.client.ts` loads them in the browser */
const Schedule: FC<{ readonly className?: string }> = ({ className }) => (
  <Files className={className} files={[]} data-schedule />
)

export default Schedule
