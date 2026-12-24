import type { ComponentType, FC } from 'react'

import FrontHeader from 'components/layout/FrontHeader'
import OtherHeader from 'components/layout/OtherHeader'
import Footer from 'components/layout/Footer'
import { PathnameContext } from './PathnameContext'
import styles from './App.module.scss'

interface Props {
  readonly pathname: string
  readonly view: ComponentType
}

const App: FC<Props> = ({ pathname, view: View }) => {
  if (pathname === '/')
    return (
      <PathnameContext value={pathname}>
        <FrontHeader />
        <View />
        <Footer />
      </PathnameContext>
    )

  return (
    <PathnameContext value={pathname}>
      <OtherHeader />
      <div className={styles.root}>
        <div className={styles.wrapper}>
          <View />
        </div>
      </div>
      <Footer />
    </PathnameContext>
  )
}

export default App
