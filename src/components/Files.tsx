import type { FC, HTMLAttributes } from 'react'

import { findFileInfo } from './Files.helpers'
import styles from './Files.module.scss'

export interface FileItem {
  readonly name: string
  readonly ext: string
  readonly url: string
}

const File: FC<FileItem> = ({ name, ext, url }) => {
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

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  readonly files: readonly FileItem[]
}

export const Files: FC<Props> = ({ files, ...props }) => {
  return (
    <div className={styles.root} {...props}>
      <ul>
        {files.map((f) => (
          <File key={f.url} {...f} />
        ))}
      </ul>
    </div>
  )
}
