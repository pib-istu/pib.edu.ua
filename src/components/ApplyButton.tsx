import type { FC } from 'react'

import { ActionLink } from './ActionLink'

interface Props {
  readonly className?: string
  readonly hasBacking?: boolean
}

export const ApplyButton: FC<Props> = ({
  className = '',
  hasBacking = false,
}) => (
  <ActionLink
    variant={hasBacking ? 'wideBacked' : 'wide'}
    href="/entrant/apply"
    className={className}
  >
    Подати заявку на вступ
  </ActionLink>
)
