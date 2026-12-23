import type { FC } from 'react'

import HeaderPseudo from './HeaderPseudo'
import Header from './Header'
import Nav from './Nav'

const OtherHeader: FC = () => {
  return (
    <div id="other_header">
      <HeaderPseudo />
      <div id="other_header_wrapper">
        <Header />
        <Nav />
      </div>
    </div>
  )
}

export default OtherHeader
