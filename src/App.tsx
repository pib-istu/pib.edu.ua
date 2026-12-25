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
  const isHome = pathname === '/'

  return (
    <PathnameContext value={pathname}>
      <a className={styles.skipLink} href="#content">
        Перейти до вмісту
      </a>
      <SiteHeader teaser={isHome ? <HomeTeaserSlider /> : undefined} />
      {isHome ? (
        <main id="content">
          <View />
        </main>
      ) : (
        <main id="content" className={styles.root}>
          <div className={styles.wrapper}>
            <View />
          </div>
        </main>
      )}
      <Footer />
    </PathnameContext>
  )
}
