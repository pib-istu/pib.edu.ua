# PIB ISTU website

[pib.edu.ua](https://pib.edu.ua)

Static website built with [Astro](https://astro.build) and React. Ported from Joomla 2.5, so it still has some legacy markup and files.

## Development

You need the Node.js version from `.nvmrc`, for example with [nvm](https://github.com/nvm-sh/nvm), and Chromium for tests:

```bash
nvm install                                  # Installs and selects the version from `.nvmrc`
npm ci
npx playwright install --only-shell chromium # Again after Playwright updates
npm run verify                               # Everything that CI checks
```

Then:

```bash
npm start            # Development server on http://localhost:3000
npm run build        # Production build into `dist/`, large because of photos
npm run serve        # Serve the production build on http://localhost:3000
npm run check:types  # Check types
npm run lint         # Check code, styles and formatting
npm run lint:fix     # Fix what can be fixed automatically
npm test             # Run all tests
npm run storybook    # Storybook on http://localhost:6006
```

### Several copies at once

To work on several branches at the same time, give each its own folder: `git worktree add ../pib-news my-branch`. Each needs its own `npm ci` and has its own `dist/`, so delete builds you don't need.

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

Before committing, run `npm run lint:fix` to format the files and `npm run build` to check photos.

### A page

1. Add a view to `src/views/`. It exports a component by default and a `title` that no other page has. Wrap the content in `PageContent` and start it with `PageHeading`, as `src/views/pib/about.tsx` does.
2. Link it where it belongs: in `MENU` of `src/components/layout/menu.ts`, which the top and the side menus share, and in `Footer.tsx` next to it. A page also gets the side menu of the section that its URL starts with.

### A news item

1. Add it to the top of `NEWS` in `src/components/articles.ts`. `href` is the URL of its page, `/home/news/<next number>-news-<date>`. The archive shows all news, and the home page shows six with the highest numbers.
2. Copy `src/views/home/news/101-news-2020-07-19.tsx` in the same folder and name the copy like the end of `href`.
3. Put the photos into `src/views/home/news/assets/<name of the view>/`, without their location.
4. Change everything in the copy that belongs to the old item:
   - the address in `findArticle`. The build fails if `NEWS` doesn't have it
   - the album name, both `base` folders and the file names in `findPhotos`. The names set the order of photos
   - the text

   Without photos, remove `PHOTOS`, `<NewsPhotos>` and their two imports.

An event is the same, but with `EVENTS` and `src/views/home/events/`.

### An album

Albums are in `src/assets/gallery/`, one folder of originals for each. The build makes small previews from them, so don't add resized copies. Visitors get originals as they are, so remove the location from photos first.

1. Put the photos into `src/assets/gallery/<album>/`.
2. In `src/views/other/gallery/category/`, copy `<album>.tsx` and `<album>.album.ts` of another album and name both after the folder. Start the name with the next number, because the gallery shows albums with higher numbers first.
3. In `<album>.album.ts`, change the title, the cover, `<photo>.jpg?square-preview`, and the file names, which set the order of photos. In the view, change the import of this file, the album name and both `base` folders.
4. To show the album on the home page, replace the photos in `src/components/home/HomePhotos.tsx`.

To add a photo to an existing album, put it into the folder and add its name to `<album>.album.ts`. The build fails when the list and the folder differ.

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

## Dependency updates

Dependabot checks npm packages and GitHub Actions monthly and opens a few pull requests, grouped in [`.github/dependabot.yml`](.github/dependabot.yml). Major versions come separately, and security fixes come at any time.

- **Check:** CI doesn't check how pages look. After updates of Astro, Vite, React or Sass, open a few pages. For major versions, read the release notes first.
- **Don't merge without a look:** `typescript` above 6.0, and `sharp` or `vite` that differ from Astro's (`npm ls sharp vite` must show one version of each).
- **Update by hand:** `@typescript/native`, which Dependabot skips, and Node.js in `.nvmrc` and `engines`. For a new major version of Node.js, also update `@types/node`; its minor and patch versions come automatically.

## Deployment

Every push to `master` is built and deployed to production by [GitHub Actions](.github/workflows/build.yaml). A failed check holds the deploy back. Pull requests are only checked, tested and built.

cPanel keeps its own settings in the `.htaccess` on the server, so a deploy replaces only the rules between the `pib.edu.ua` markers there. Edit them in [`public/.htaccess`](public/.htaccess), not on the server. The first deploy that finds no markers keeps only the blocks marked as cPanel-generated. Don't change PHP settings in cPanel while a deploy runs, because it may overwrite them.
