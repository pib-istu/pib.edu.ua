import type { Decorator, Preview } from '@storybook/react-vite'

import { PathnameContext } from '../src/PathnameContext'
import {
  loadLegacyScripts,
  loadLegacyStylesheets,
  removeLegacyStylesheets,
  waitForStylesheets,
} from './legacyAssets'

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
    const { clientScript } = context.parameters.site ?? {}
    const { mount } = context

    // Client scripts need the rendered component. Unlike effects, `mount` is awaited, so an error in a script fails its story
    context.mount = async (...args) => {
      const canvas = await mount(...args)

      // On the site a stylesheet inside a page holds back the scripts after it, and sliders measure sizes when they start
      await waitForStylesheets(context.canvasElement)
      await clientScript?.()
      return canvas
    }

    // Same as in `src/pages/[...path].astro`. Fonts and hyphenation depend on it
    document.documentElement.lang = 'uk-ua'

    await loadLegacyStylesheets()

    // Otherwise the site's styles would also change docs pages
    if (!clientScript) return removeLegacyStylesheets

    await loadLegacyScripts()

    // Vitest gives every file its own page and fails if a test reloads it
    if ('__vitest_browser__' in window) return removeLegacyStylesheets

    // Client scripts run once per page and legacy scripts change built-in objects,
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
