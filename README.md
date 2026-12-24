# PIB ISTU website

[pib.edu.ua](https://pib.edu.ua)

Static website built with [Astro](https://astro.build) and React. Ported from Joomla 2.5, so it still has some legacy markup and files.

## Development

You need the Node.js version from `.nvmrc`, for example with [nvm](https://github.com/nvm-sh/nvm), and Chromium for tests:

```bash
nvm install                                  # Installs and selects the version from `.nvmrc`
npm ci
npx playwright install --only-shell chromium # Again after Playwright updates
npm run verify                               # Everything that CI checks. Passes on a fresh copy
```

Then:

```bash
npm start            # Development server on http://localhost:3000
npm run build        # Production build into `dist/`, about 1.4 GB because of photos. Fails on broken links
npm run serve        # Serve the production build on http://localhost:3000
npm run check:types  # Check types
npm run lint         # Check code, styles and formatting
npm run lint:fix     # Fix what can be fixed automatically
npm test             # Run all tests
npm run storybook    # Storybook on http://localhost:6006
```

Run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once, so `git blame` skips commits that only change formatting. GitHub does it on its own.

### Several copies at once

To work on several branches at the same time, give each its own folder: `git worktree add ../pib-news my-branch`. Each needs its own `npm ci`, about 0.5 GB, and has its own `dist/` and `.screenshots/`, so delete builds you don't need.

`npm start` takes the next free port on its own. Choose one for Storybook: `npm run storybook -- --port 6007`.

## Structure

| Path                            | Purpose                                                                 |
| ------------------------------- | ----------------------------------------------------------------------- |
| `src/views/`                    | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/` |
| `src/components/`               | React components, rendered to HTML at build time, in folders by purpose |
| `src/components/**/*.client.ts` | Behaviour of components in the browser, loaded through `src/client.ts`  |
| `src/App.tsx`                   | Header, footer and page frame                                           |
| `src/**/*.module.scss`          | Styles, next to the components and pages that use them                  |
| `src/global.scss`               | Fonts, defaults of elements and classes for plain text                  |
| `src/pages/`                    | Astro routes: the HTML document for all views and `sitemap.xml`         |
| `src/**/assets/`                | Images and fonts, next to the code that uses them                       |
| `public/`                       | Files copied to the site as they are                                    |

Type checks know where each file runs: for example, components can't use `document`, and browser scripts can't use Node.js. `AGENTS.md` lists the TypeScript projects.

React runs only during the build, so hooks such as `useEffect` and event handlers do nothing on the site. Put browser behaviour into a `*.client.ts` file next to the component and import it in `src/client.ts`.

## Publishing

Merging to `master` publishes the changes. Nothing reminds you to link a new page, so add it to every list below. The sitemap needs nothing.

Before committing, run `npm run lint:fix` to format the files and `npm run build` to check links and photos.

### A page

1. Add a view to `src/views/`. It exports a component by default and a `title` that no other page has. Wrap the content in `PageContent` and start it with `PageHeading`, as `src/views/pib/about.tsx` does.
2. Link it where it belongs: in `MENU` of `src/components/layout/menu.ts`, which the top and the side menus share, and in `Footer.tsx` next to it. A page also gets the side menu of the section that its URL starts with.

### A news item

1. Copy `src/views/home/news/101-news-2020-07-19.tsx` in the same folder and name the copy `<next number>-news-<date>.tsx`.
2. Put the photos into `src/views/home/news/assets/<name of the view>/`, without their location.
3. Change everything in the copy that belongs to the old item:
   - `title` of the page, which no other page may have
   - the album name, both `base` folders and the file names in `findPhotos`. The names set the order of photos
   - `date`, `title` and `href` of `ArticleHeader`. `href` is the page's own URL, `/home/news/<name of the view>`
   - the text and `title` of `NewsPhotos`

   Without photos, remove `PHOTOS`, `<NewsPhotos>` and their two imports.

4. Add an `ArticleHeader` with the same `date`, `title` and `href` to the top of `src/views/home/news.tsx`, the archive.
5. Add it to the top of the list in `src/components/home/HomeNews.tsx`, the home page, and remove the oldest one there.

### An album

Albums are in `src/assets/gallery/`, one folder of originals for each. The build makes small previews from them, so don't add resized copies. Visitors get originals as they are, so remove the location from photos first.

1. Put the photos into `src/assets/gallery/<album>/`.
2. In `src/views/other/gallery/category/`, copy `<album>.tsx` and `<album>.photos.ts` of another album and name both after the folder. In the view, change the import of the list, both titles, the album name and both `base` folders. In the list, change the file names, which set the order of photos.
3. In `src/views/other/gallery.tsx`, import a cover, `<photo>.jpg?square-preview`, and `PHOTO_NAMES` of the album, and add an `AlbumCard` with them to the top.
4. To show the album on the home page, replace the photos in `src/components/home/HomePhotos.tsx`.

To add a photo to an existing album, put it into the folder and add its name to `<album>.photos.ts`. The build fails when the list and the folder differ.

### A review

Put the photo, 149×199 pixels, into `src/assets/opinions/` and add the review to `src/components/opinions.ts`. The home page and `/home/reviews/` both show this list. Pick the largest `textSize` with which the text fits into the slider of the home page.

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
npm test                 # Everything
npm run test:unit        # Only `*.test.ts(x)`, without a browser
npm run test:unit:watch  # The same, again after every change
npm run test:stories     # Only stories
```

Tests need no internet: the browser can't reach other hosts.

### Screenshots

Changes that shouldn't be visible, such as moving styles, can be checked by comparing screenshots of all stories before and after:

```bash
git switch --detach <commit> # The last commit before your change
npm run screenshots:save     # Takes screenshots of all stories
git switch my-branch
npm run screenshots:compare  # Fails for every story that looks different

# Only one story file, which is faster while you're fixing it
npm run screenshots:compare -- src/components/layout/Nav.stories.tsx
```

Each story is captured with the window 1440 pixels wide and 980 pixels wide. The second is what phones use, because pages have no viewport tag. Differences are in `.screenshots/changed/`: `*-actual.png` is the new look and `*-diff.png` marks changed pixels. Every run clears them first.

The comparison also fails when:

- A story is new or missing
- An image doesn't load
- The width of the page changes, because phones zoom out to show content that is wider than the page

Both commits need these commands and the same stories, so commit new stories before the change. Run `npm ci` after switching if `package-lock.json` differs. Compare on one computer, because fonts look different on others. That's why screenshots aren't committed and CI doesn't compare them.

## Dependency updates

Dependabot checks npm packages and GitHub Actions monthly and opens a few pull requests, grouped in [`.github/dependabot.yml`](.github/dependabot.yml). Major versions come separately, and security fixes come at any time.

- **Check:** CI doesn't compare how pages look. After updates of Astro, Vite, React or Sass, [compare screenshots](#screenshots) and open a few pages. For major versions, read the release notes first.
- **Don't merge without a look:** `typescript` above 6.0, and `sharp` or `vite` that differ from Astro's (`npm ls sharp vite` must show one version of each).
- **Update by hand:** `@typescript/native`, which Dependabot skips, and Node.js in `.nvmrc` and `engines`. For a new major version of Node.js, also update `@types/node`; its minor and patch versions come automatically.

## Deployment

Every push to `master` is built and deployed to production by [GitHub Actions](.github/workflows/build.yaml). A failed check holds the deploy back. Pull requests are only checked, tested and built.
