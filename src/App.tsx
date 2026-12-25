import type { ComponentType, FC } from 'react'

import { HomeTeaserSlider } from 'components/home/HomeTeaserSlider'
import { Footer } from 'components/layout/Footer'
import { SiteHeader } from 'components/layout/SiteHeader'
import { PathnameContext } from './PathnameContext'
import styles from './App.module.scss'

interface Props {
  readonly pathname: string
  readonly view: ComponentType
}

export const App: FC<Props> = ({ pathname, view: View }) => {
  if (pathname === '/')
    return (
      <PathnameContext value={pathname}>
        <SiteHeader teaser={<HomeTeaserSlider />} />
        <View />
        <Footer />
      </PathnameContext>
    )

  return (
    <PathnameContext value={pathname}>
      <SiteHeader />
      <div className={styles.root}>
        <div className={styles.wrapper}>
          <View />
        </div>
      </div>
      <Footer />
    </PathnameContext>
  )
}
