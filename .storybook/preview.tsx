import type { Decorator, Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
import type { FC } from 'react'

import { PathnameContext } from '../src/PathnameContext'
import {
  loadLegacyScripts,
  loadLegacyStylesheets,
  removeLegacyStylesheets,
} from './legacyAssets'

const ClientScript: FC<{ readonly load: () => Promise<unknown> }> = ({
  load,
}) => {
  useEffect(() => {
    // Unlike `console.error`, it also fails the test of the story
    load().catch(reportError)
  }, [load])

  return null
}

const withSite: Decorator = (Story, { parameters }) => {
  const { pathname = '/', clientScript } = parameters.site ?? {}

  return (
    <PathnameContext value={pathname}>
      <Story />
      {clientScript && <ClientScript load={clientScript} />}
    </PathnameContext>
  )
}

export default {
  tags: ['autodocs'],
  decorators: [withSite],
  // Also runs when args change, but the cleanup runs only when the story goes away
  beforeEach: async ({ parameters }) => {
    const { clientScript } = parameters.site ?? {}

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
