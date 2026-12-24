# PIB ISTU website

[pib.edu.ua](https://pib.edu.ua)

Static website built with [Astro](https://astro.build) and React. Ported from Joomla 2.5, so it has a lot of legacy code and assets.

## Development

Use the Node version from `.nvmrc`.

```bash
npm ci
npm start            # Development server on http://localhost:3000
npm run build        # Production build into `dist/`, about 1.4 GB because of `public/`
npm run serve        # Serve the production build on http://localhost:3000
npm run check:types  # Check types
npm run lint         # Check code, styles and formatting
npm run lint:fix     # Fix what can be fixed automatically
npm test             # Run all tests
npm run storybook    # Storybook on http://localhost:6006
```

Run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once, so `git blame` skips commits that only change formatting. GitHub does it on its own.

## Structure

| Path                            | Purpose                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `src/views/`                    | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/`           |
| `src/components/`               | React components, rendered to HTML at build time                                  |
| `src/components/**/*.client.ts` | Behaviour of components in the browser, loaded through `src/client.ts`            |
| `src/App.tsx`                   | Header, footer and page frame                                                     |
| `src/**/*.module.scss`          | Styles, next to the components and pages that use them                            |
| `src/global.scss`               | Fonts, defaults of elements and classes for plain text                            |
| `src/pages/`                    | Astro routes: the HTML document for all views and `sitemap.xml`                   |
| `src/**/assets/`                | Images and fonts, next to the code that uses them                                 |
| `public/`                       | Files copied to the site as they are, including CSS and scripts of legacy modules |

To add a page, add a file to `src/views/`. It exports a component by default and, optionally, a `title` and a `Head` component with extra elements for `<head>`.

Type checks know where each file runs: for example, components can't use `document`, and browser scripts can't use Node.js. `AGENTS.md` lists the TypeScript projects.

React runs only during the build, so hooks such as `useEffect` and event handlers do nothing on the site. Put browser behaviour into a `*.client.ts` file next to the component and import it in `src/client.ts`.

## Storybook

Stories live next to their components in `<Component>.stories.tsx`. They get the site's stylesheets, fonts and images, so components look as they do on the site. Two story parameters recreate the page around a component, both inside `parameters.site`:

| Parameter         | Purpose                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `pathname`        | Current path, for menus: `'/pib/about'`                                                       |
| `hasClientScript` | Runs browser scripts as on the site: legacy ones and then `src/client.ts`. Requests are faked |

Helpers for stories are in `.storybook/`: `decorators.tsx` recreates the frame of a page around a component, and `play.ts` has steps for `play` functions, such as waiting until a visitor can see an element.

Storybook is only for development and isn't published. `npm run build:storybook` skips photos and documents from `public/`; if a component needs another file or folder there, add it to `.storybook/main.ts`.

## Tests

Tests run with [Vitest](https://vitest.dev). Stories are tests too: each one is rendered in Chromium, runs its `play` function and is checked for accessibility.

```bash
npx playwright install --only-shell chromium # Once, and after Playwright updates
npm test                                     # Everything
npm run test:unit                            # Only `*.test.ts(x)`, without a browser
npm run test:unit:watch                      # The same, again after every change
npm run test:stories                         # Only stories
```

Tests need no internet: the browser can't reach other hosts, and Storybook uses a local copy of jQuery.

## Deployment

Every push to `master` is built and deployed to production by [GitHub Actions](.github/workflows/build.yaml). Pull requests are only checked, tested and built.
