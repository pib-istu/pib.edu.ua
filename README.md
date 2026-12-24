# PIB ISTU website

[pib.edu.ua](https://pib.edu.ua)

Static website built with [Astro](https://astro.build) and React. Ported from Joomla 2.5, so it still has some legacy markup and files.

## Development

Use the Node version from `.nvmrc`.

```bash
npm ci
npm start            # Development server on http://localhost:3000
npm run build        # Production build into `dist/`, about 1.3 GB because of photos
npm run serve        # Serve the production build on http://localhost:3000
npm run check:types  # Check types
npm run lint         # Check code, styles and formatting
npm run lint:fix     # Fix what can be fixed automatically
npm test             # Run all tests
npm run storybook    # Storybook on http://localhost:6006
```

Run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once, so `git blame` skips commits that only change formatting. GitHub does it on its own.

## Structure

| Path                            | Purpose                                                                 |
| ------------------------------- | ----------------------------------------------------------------------- |
| `src/views/`                    | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/` |
| `src/components/`               | React components, rendered to HTML at build time                        |
| `src/components/**/*.client.ts` | Behaviour of components in the browser, loaded through `src/client.ts`  |
| `src/App.tsx`                   | Header, footer and page frame                                           |
| `src/**/*.module.scss`          | Styles, next to the components and pages that use them                  |
| `src/global.scss`               | Fonts, defaults of elements and classes for plain text                  |
| `src/pages/`                    | Astro routes: the HTML document for all views and `sitemap.xml`         |
| `src/**/assets/`                | Images and fonts, next to the code that uses them                       |
| `public/`                       | Files copied to the site as they are                                    |

To add a page, add a file to `src/views/`. It exports a component by default and, optionally, a `title`.

### Photos

Albums of the gallery are in `src/assets/gallery/`, one folder with originals for each. The build makes small previews from them, so don't add resized copies.

- **To add a photo**, put it into the folder of its album and add its name to `src/views/other/gallery/category/<album>.photos.ts`. The list sets the order.
- **To add an album**, name everything after it: a folder in `src/assets/gallery/`, a view `src/views/other/gallery/category/<album>.tsx` and a list of photos `<album>.photos.ts` next to it. The easiest way is to copy another album. Then add its card to `src/views/other/gallery.tsx`, with a cover imported as `<photo>.jpg?square-preview`.

The build fails when the list of an album and its files differ. Visitors get originals as they are, so remove the location from new photos first.

Type checks know where each file runs: for example, components can't use `document`, and browser scripts can't use Node.js. `AGENTS.md` lists the TypeScript projects.

React runs only during the build, so hooks such as `useEffect` and event handlers do nothing on the site. Put browser behaviour into a `*.client.ts` file next to the component and import it in `src/client.ts`.

## Storybook

Stories live next to their components in `<Component>.stories.tsx`. They get the site's stylesheets, fonts and images, so components look as they do on the site. Two story parameters recreate the page around a component, both inside `parameters.site`:

| Parameter         | Purpose                                                 |
| ----------------- | ------------------------------------------------------- |
| `pathname`        | Current path, for menus: `'/pib/about'`                 |
| `hasClientScript` | Runs `src/client.ts` as on the site. Requests are faked |

Helpers for stories are in `.storybook/`: `decorators.tsx` recreates the frame of a page around a component, and `play.ts` has steps for `play` functions, such as waiting until a visitor can see an element.

Storybook is only for development and isn't published. `npm run build:storybook` leaves out `public/`, because no component needs files from it; if one does, add its folder to `staticDirs` in `.storybook/main.ts`.

## Tests

Tests run with [Vitest](https://vitest.dev). Stories are tests too: each one is rendered in Chromium, runs its `play` function and is checked for accessibility.

```bash
npx playwright install --only-shell chromium # Once, and after Playwright updates
npm test                                     # Everything
npm run test:unit                            # Only `*.test.ts(x)`, without a browser
npm run test:unit:watch                      # The same, again after every change
npm run test:stories                         # Only stories
```

Tests need no internet: the browser can't reach other hosts.

### Screenshots

Changes that shouldn't be visible, such as moving styles, can be checked by comparing screenshots of all stories before and after:

```bash
git switch master            # Or any other commit to compare with
npm run screenshots:save     # Takes screenshots of all stories
git switch my-branch
npm run screenshots:compare  # Fails for every story that looks different

# Only one story file, which is faster while you're fixing it
npm run screenshots:compare -- src/components/Nav.stories.tsx
```

Each story is captured with the window 1440 pixels wide and 980 pixels wide. The second is what phones use, because pages have no viewport tag. Differences are in `.screenshots/changed/`: `*-actual.png` is the new look and `*-diff.png` marks changed pixels. Every run clears them first.

The comparison also fails when:

- A story is new or missing
- An image doesn't load
- The width of the page changes, because phones zoom out to show content that is wider than the page

Both commits need the screenshot commands and the same stories. Compare on one computer, because fonts look different on others. That's why screenshots aren't committed and CI doesn't compare them.

## Deployment

Every push to `master` is built and deployed to production by [GitHub Actions](.github/workflows/build.yaml). Pull requests are only checked, tested and built.
