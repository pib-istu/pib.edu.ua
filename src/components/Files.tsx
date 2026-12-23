import type { FC, HTMLAttributes } from 'react'

import { findFileInfo } from './Files.helpers'

interface FileProps {
  name: string
  ext: string
  url: string
}

const File: FC<FileProps> = ({ name, ext, url }) => {
  const info = findFileInfo(ext)

  return (
    <li className="easyfolderlisting__item">
      <img
        className="easyfolderlisting__icon"
        src={info.iconSrc}
        alt={info.alt}
      />{' '}
      <a
        className="easyfolderlisting__link"
        href={url}
        target="_blank"
        rel="nofollow noreferrer"
      >
        {name}
      </a>
    </li>
  )
}

export interface FileItem {
  readonly type: string
  readonly name: string
  readonly ext: string
  readonly url: string
}

interface Props extends HTMLAttributes<HTMLDivElement> {
  readonly files: readonly FileItem[]
}

export const Files: FC<Props> = ({ files, ...props }) => {
  return (
    <div className="easyfolderlisting" {...props}>
      <ul style={{ listStyle: 'none' }}>
        {files.map((f) => (
          <File key={f.url} {...f} />
        ))}
      </ul>
    </div>
  )
}
