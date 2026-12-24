// Parents that components have on the site, because many styles depend on their IDs.
// Must match `App.tsx` and `OtherHeader.tsx`
import type { Decorator } from '@storybook/react-vite'

import { WithSidebar } from '../src/components/WithSidebar'

/** Header of every page except the home page */
export const withHeader: Decorator = (Story) => (
  <div id="other_header">
    <div id="other_header_wrapper">
      <Story />
    </div>
  </div>
)

/** Main part of every page except the home page. Views render directly inside it */
export const withPage: Decorator = (Story) => (
  <div id="other_main">
    <div className="top">
      <div className="bottom">
        <div className="wrapper">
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
