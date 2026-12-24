import type { FC, HTMLAttributes } from 'react'

import { findFileInfo } from './Files.helpers'
import styles from './Files.module.scss'

interface FileProps {
  name: string
  ext: string
  url: string
}

const File: FC<FileProps> = ({ name, ext, url }) => {
  const info = findFileInfo(ext)

  return (
    <li className={styles.file}>
      <img className={styles.icon} src={info.iconSrc} alt={info.alt} />{' '}
      <a
        className={styles.link}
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
    <div {...props}>
      <ul>
        {files.map((f) => (
          <File key={f.url} {...f} />
        ))}
      </ul>
    </div>
  )
}
