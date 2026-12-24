import type { Decorator, Preview } from '@storybook/react-vite'
import { spyOn } from 'storybook/test'

import {
  createScheduleServer,
  SCHEDULE_FILES,
} from '../src/components/Schedule.fixtures'
import { PathnameContext } from '../src/PathnameContext'
import {
  loadLegacyScripts,
  loadLegacyStylesheets,
  removeLegacyStylesheets,
  waitForStylesheets,
} from './legacyAssets'

const stopNavigation = (event: MouseEvent) => {
  const isLink = event.target instanceof Element && event.target.closest('a')

  // When the script that handles a link is broken, the click would leave the story,
  // and the test would lose its connection instead of failing
  if (isLink) event.preventDefault()
}

const withSite: Decorator = (Story, { parameters }) => {
  const { pathname = '/' } = parameters.site ?? {}

  return (
    <PathnameContext value={pathname}>
      <Story />
    </PathnameContext>
  )
}

export default {
  tags: ['autodocs'],
  decorators: [withSite],
  // Also runs when args change, but the cleanup runs only when the story goes away
  beforeEach: async (context) => {
    const { hasClientScript = false } = context.parameters.site ?? {}
    const { mount } = context

    // The client script needs the rendered component. Unlike effects, `mount` is awaited, so an error in it fails the story
    context.mount = async (...args) => {
      const canvas = await mount(...args)

      // On the site a stylesheet inside a page holds back the scripts after it, and sliders measure sizes when they start
      await waitForStylesheets(context.canvasElement)

      // The same entry as on the site, so a module missing there fails the stories that need it
      if (hasClientScript) await import('../src/client')

      return canvas
    }

    // Same as in `src/pages/[...path].astro`. Fonts and hyphenation depend on it
    document.documentElement.lang = 'uk-ua'

    await loadLegacyStylesheets()

    // Otherwise the site's styles would also change docs pages
    if (!hasClientScript) return removeLegacyStylesheets

    await loadLegacyScripts()
    window.addEventListener('click', stopNavigation)

    // The client script requests the schedule on every page
    spyOn(window, 'fetch').mockImplementation(
      createScheduleServer(() => Response.json(SCHEDULE_FILES)),
    )

    // Vitest gives every file its own page and fails if a test reloads it
    if ('__vitest_browser__' in window) return removeLegacyStylesheets

    // The client script runs once per page and legacy scripts change built-in objects,
    // so whatever renders next needs a fresh page
    return () => location.reload()
  },
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: {
      // Site styles and element IDs are global, so every story on a docs page needs its own document
      story: { inline: false, height: '400px' },
    },
  },
} satisfies Preview
