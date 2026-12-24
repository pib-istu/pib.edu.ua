// Parents that components have on the site, because they set the width, the background and defaults of text.
// Must match `App.tsx` and `OtherHeader.tsx`
import type { Decorator } from '@storybook/react-vite'

import pageStyles from '../src/App.module.scss'
import headerStyles from '../src/components/OtherHeader.module.scss'
import { WithSidebar } from '../src/components/WithSidebar'

/** Header of every page except the home page */
export const withHeader: Decorator = (Story) => (
  <div className={headerStyles.root}>
    <div className={headerStyles.wrapper}>
      <Story />
    </div>
  </div>
)

/** Main part of every page except the home page. Views render directly inside it */
export const withPage: Decorator = (Story) => (
  <div id="other_main" className={pageStyles.root}>
    <div className={pageStyles.top}>
      <div className={pageStyles.bottom}>
        <div className={pageStyles.wrapper}>
          <Story />
        </div>
      </div>
    </div>
  </div>
)

/** Content of a page with the side menu */
export const withContent: Decorator = (Story, context) =>
  withPage(
    () => (
      <WithSidebar>
        <Story />
      </WithSidebar>
    ),
    context,
  )

/** Content of a page without the side menu */
export const withWideContent: Decorator = (Story, context) =>
  withPage(
    () => (
      <WithSidebar shouldShowSidebar={false}>
        <Story />
      </WithSidebar>
    ),
    context,
  )
