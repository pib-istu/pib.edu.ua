import type { ComponentType, FC } from 'react'

import FrontHeader from 'components/FrontHeader'
import OtherHeader from 'components/OtherHeader'
import Footer from 'components/Footer'
import { PathnameContext } from './PathnameContext'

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
      <div id="other_main">
        <div className="top">
          <div className="bottom">
            <div className="wrapper">
              <View />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </PathnameContext>
  )
}

export default App
