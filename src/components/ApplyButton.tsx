import type { FC } from 'react'

import { ActionLink } from './ActionLink'

interface Props {
  readonly className?: string
}

export const ApplyButton: FC<Props> = ({ className = '' }) => (
  <ActionLink variant="wide" href="/entrant/apply" className={className}>
    Подати заявку на вступ
  </ActionLink>
)
