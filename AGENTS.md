# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

Public website of the Poltava Institute of Business (pib.edu.ua): about 90 static pages in Ukrainian, ported from Joomla 2.5. Astro builds them from React components written in TSX. All content is written by hand in TSX; there is no CMS.

React runs only at build time. The browser gets plain HTML and one small bundle built from `src/client.ts`.

## Development Commands

```bash
npm start                  # Development server on port 3000, or the next free one
npm run verify             # Everything that CI checks: types, linters, tests and both builds
npm run build              # Production build into dist/
npm run serve              # Serve the production build on port 3000
npm run check:types        # Types. Add `:ts` or `:astro` for a part
npm run lint               # ESLint, Stylelint and Prettier
npm run lint:fix           # The same, with automatic fixes
npm test                   # All tests
npm run test:unit          # Only unit tests. Add `:watch` for watch mode
npm run test:stories       # Only stories, in Chromium
npm run storybook          # Storybook on port 6006
npm run build:storybook    # Only to check that it builds
```

Prefer npm scripts from `package.json` to running tools directly. `README.md` explains the setup, several copies at once, and how to publish a page, a news item or an album.

Two TypeScript versions are installed on purpose: `@typescript/native` is TypeScript 7 and checks `.ts` and `.tsx`, while `typescript` stays on version 6 because `@astrojs/check` and `typescript-eslint` don't support 7 yet.

`tsconfig.json` only lists the projects below, and `tsconfig.base.json` has their shared options. They only check types: Astro, Vite and Storybook do the building.

| Project                 | Files                                                                 | Can use                     |
| ----------------------- | --------------------------------------------------------------------- | --------------------------- |
| `tsconfig.site.json`    | Everything in `src/` that isn't listed below                          | Neither the DOM nor Node.js |
| `tsconfig.browser.json` | `src/client.ts`, `*.client.ts` and files they share with views        | The DOM                     |
| `tsconfig.astro.json`   | `src/pages/`, `src/middleware.ts`                                     | Node.js, Astro's modules    |
| `tsconfig.test.json`    | Unit tests, stories, `.storybook/`                                    | The DOM, Node.js            |
| `tsconfig.tooling.json` | `*.config.ts`, `vite/`, Node.js files of `.storybook/` and `.agents/` | Node.js                     |

- Components can use neither the DOM nor Node.js, because they render in Node.js during the build and in a browser in Storybook
- `astro` and `test` cover both environments, so ESLint checks there that pages don't use the browser and stories don't use Node.js
- `site` and `browser` can't import files of other projects. If both need a file, add it to `include` of `tsconfig.browser.json`, so it's checked in both environments
- ESLint fails on a TypeScript file that belongs to no project. Tool configs are written in TypeScript where the tool can load it

Photos of the gallery and `public/` are large, and every build copies both to `dist/`. Don't keep extra copies of `dist/`. Linters skip `public/`.

## Architecture

| Path                        | Purpose                                                                 |
| --------------------------- | ----------------------------------------------------------------------- |
| `src/views/`                | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/` |
| `src/components/`           | Components that views and the page frame use, see below                 |
| `src/App.tsx`               | Page frame: header, footer and content wrappers                         |
| `src/routes.ts`             | List of views, used for pages and the sitemap                           |
| `src/client.ts`             | Entry of the browser bundle                                             |
| `src/pages/[...path].astro` | HTML document of every page except 404, which has `404.astro`           |
| `src/global.scss`           | Fonts, defaults of elements and classes for plain text                  |
| `src/assets/`               | Images that both components and views use, gallery photos and fonts     |
| `vite/`                     | Vite plugin that makes previews of photos                               |
| `public/`                   | Files copied to the site as they are                                    |

- **Dependencies point one way.** Views use components, never the reverse. Stories may show content of views.
- **Write TSX, not `.astro`.** The documents `src/pages/[...path].astro` and `src/pages/404.astro` are the only exceptions, because Astro can't route to `.tsx` and adds bundled scripts and styles only to a document written in `.astro`.
- **A view** exports a component by default and its own `title`. The build fails without a title, and a test fails when two pages have the same one.
- **Hooks with effects or state and event handlers do nothing**, because components never run in the browser. Put behaviour into `<Component>.client.ts` next to the component and import it in `src/client.ts`. Every page except 404 loads all modules, so check that the elements exist, and an error in one stops those after it.
- **Scripts find elements by `data-` attributes**, such as `data-teaser`, never by classes or by IDs written in the script. Styles don't use these attributes. Name them after what the element is, not after what the script does. State lives in attributes that assistive technology knows, such as `aria-expanded`, `aria-current`, `hidden` and `inert`, and both scripts and styles may use them. For any other state, a script sets an attribute that starts with `data-is-`.
- **Content stays reachable without scripts.** Mark content that a script opens with `data-shown-without-script`, and the document shows it when `src/client.ts` can't run or breaks.
- **Stories and tests** (`*.stories.tsx`, `*.test.tsx`) are excluded from pages in `src/routes.ts`.
- **Content that several places show is written once**, as typed data that they all read: menus in `src/components/layout/menu.ts`, news and events in `src/components/articles.ts`, reviews in `src/components/opinions.ts`, and albums in `*.album.ts` next to their views.
- **The current path** comes from `PathnameContext` and has no trailing slash, like links in the menus. Pages are built with the active links already marked.

### Components

Folders in `src/components/` are named after what their components are for, not after URLs:

| Folder       | Components                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout/`    | Frame of every page: header, menus, footer, and `PageContent` with the optional sidebar                                                     |
| `home/`      | Sections of the home page, named `Home*`                                                                                                    |
| `courses/`   | Courses of the institute and the college: their lists and the content of a course page                                                      |
| `admission/` | Steps of admission, named `Admission*`, for both the institute and the college. `institute/` has the texts for each group of its applicants |
| `gallery/`   | Albums, and photos in news                                                                                                                  |
| None         | Everything that several of these folders or unrelated pages use, such as `ActionLink`                                                       |

- Styles, stories, tests, scripts, data and `assets/<Component>/` stay next to their component. Storybook takes the titles of stories from these paths
- A component of one feature moves out of its folder only when something unrelated needs it
- Components have named exports. Default exports are only for views, stories and configs, where the routing or a tool reads them

### Files in `public/`

Pages use it only for documents, never for photos, scripts, styles or images of components. Files that nothing uses may still have links from other sites, so don't delete or rename anything in `public/media` or `public/images` unless asked to.

### Images

- Images live in an `assets` folder next to the components that use them, or in the closest folder that holds all of these components. Name them in Latin letters without spaces.
- **Pictures that no page shows yet or any more are in `unpublished` folders** inside the `assets` folder where they belong. Only imported images get to the site, so don't import them or include these folders in `import.meta.glob`.
- **Import images with `?url`**: `import logo from './assets/SiteBrand/logo.svg?url&no-inline'`. It gives a URL string everywhere, while Astro turns an import without it into an object. A wrong path fails the build. Use the same import for links to full-size images.
- **Gallery albums** are in `src/assets/gallery/`, named like their view. They hold only originals, which open when a visitor clicks a photo. `<album>.album.ts` next to the view has the title, the cover and the list of photos in order, and the build fails if the list and the folder differ. It's a separate file so that `src/views/other/gallery.tsx`, which finds all of them on its own, can count photos without loading them.
- **Previews aren't in the repository.** `vite/photoPreviews.ts` makes them from originals, in pixels: `photo.jpg?preview` is 162×140 for album pages and news, `photo.jpg?square-preview` is 121×121 for album covers and the home page. Both are cropped around the centre. `photo.jpg?whole-preview` fits into 162×213 and isn't cropped, for scans and photos that lose their meaning otherwise. All three also have a file for sharp screens. `poster.jpg?poster-preview` is a picture as wide as its place on the page, in widths up to 1080 so that phones don't load too much, and `?wide-poster-preview` goes up to 1546 for a desktop `<source>`. Both need `sizes`. Tools that load images need this plugin in their Vite config, otherwise they get URLs of originals.
- **An import of a preview gives attributes of an `<img>`**, not a URL: `<img {...preview} alt="" />`. Its `width` and `height` keep the place until the file loads.
- **`sharp` must stay on the version that Astro installs** (`npm ls sharp`). Update them together, otherwise two versions are installed.
- Visitors can download originals with everything stored in them, so remove the location from new photos. The steps for adding photos and albums are in `README.md`.

### Fonts

Files in `src/assets/fonts/` are a subset of PT Sans: all of Latin, Ukrainian and Russian, punctuation and symbols, without some letters of other Cyrillic languages. Inside they are named PIB Sans, because the license doesn't allow changed files under the original name. A new subset has to keep the names of glyphs, otherwise macOS draws the same letters differently.

### URLs

Keep existing URLs of pages and documents, including the trailing slash, `/sitemap.xml` and `/404.html`. Many file names are Cyrillic and contain spaces. The site is built and hosted on Linux, where names are case-sensitive, unlike on macOS.

IDs of page sections, such as `#opinions` or `#contacts-other`, are targets of links, also from other sites. Keep them, but style with classes. Headers, footers and wrappers don't need one.

## Code Guidelines

### Always Do

- Read files before modifying them and understand the existing code first
- Update docs in the same pull request as the behaviour they describe. Rewrite or shorten the affected passage instead of appending history
- Use `zod` to validate unknown input, such as API responses. Import `zod/mini` in code for the browser to keep the bundle small
- Create a story file next to every new component
- Check a pattern in legacy code before copying it: much of it doesn't follow these rules
- Keep changes within the task's scope
- Give temporary solutions and workarounds a `@todo` comment with the reason, the intended fix and when to remove them
- Add a comment explaining the reason for every `preventDefault()` or `stopPropagation()` call

### When Removing Code

Check if removed functions, constants and types are used elsewhere and clean them up if not. Recursively check if cleaned-up code can also be removed.

### When Renaming

Keep one term per concept everywhere: component, prop, CSS class, element ID, file name. TypeScript doesn't read `data-` attributes that scripts look for, so a rename can compile and then fail in the browser. Search for the raw string across every file type before calling it done.

### Never Do

- Introduce security vulnerabilities (XSS, injection, OWASP top 10)
- Skip TypeScript types or use `any` without justification
- Commit `.env` files or secrets. The repository is public
- Stage or commit changes of instruction files, such as `AGENTS.md` and `CLAUDE.md`, unless asked to
- Push directly to `master`: it deploys to production

### Prefer

- **Dumb components** - Presentational components that get everything through props
- **Proper HTML elements** - `<button>` and `<input>` over divs with handlers
- **Early returns** - Use them instead of `else if` chains
- **Inline until extraction pays** - A constant, helper, component or file exists because several places need the same behaviour and should change together, or because it is substantial enough to read on its own. Code that only looks alike stays separate, because it usually diverges. A unit test or a shorter file alone is no reason to extract
- **Plain constructs** - Model mutually exclusive steps or modes as one discriminated union, not as overlapping boolean checks. Use a direct expression rather than a generic helper that callers have to unpack

### Comments

- Code is the primary way to express intent. Prefer a clearer name or type over a comment, and default to none.
- A comment earns its place only by telling the reader what the code can't:

  - a non-obvious _why_ or deliberate choice
  - a gotcha, requirement, or invariant a maintainer could silently break
  - what a sentinel or magic value means (e.g. `0` = unsupported, `null` = unset)
  - a `@todo` or `@deprecated` marker and the condition to remove it

  Otherwise drop it. Don't restate or narrate mechanics.

- Prefer JSDoc for comments on elements IDEs can refer to: variables, properties, functions, types, etc.
- Indent multiline comments correctly:

  ```tsx
  /**
   * Some example
   *
   * @note This is a multiline example
   *       to show indentation
   */
  ```

- Section dividers are fine in long files with several sections. Style them as Markdown headers:

  ```ts
  // Section
  // =======

  // Subsection
  // ----------
  ```

- Add a link to a comment only when it points somewhere useful, such as the reason for a fix.
- If a comment you touch contradicts the code, fix or remove it.

### TypeScript

- **Avoid type casting** - Fix the types instead of using `as Type`. As the last resort, disable the lint rule with the reason.
- **Avoid unnecessary type aliases** - Prefer `MyType | null` directly instead of `type MyNullableType = MyType | null`.
- **Exhaustive switch statements** - Use `satisfies never` in the `default` case to catch unhandled values at compile time. Always include a fallback return after the check:

  ```typescript
  switch (type) {
    case 'a':
      return 'A'
    default:
      void (type satisfies never) // compile error if a new value is added
      return 'fallback'
  }
  ```

- **`const` arrow functions** - Write `const foo = () => {}`, not `function foo() {}`. Use `function` only where an arrow can't work (own `this`, generators, overloads).
- **Classes for state and values** - State with a lifecycle (changing fields, timers, listeners) is a class, not module-level `let` variables or a factory returning closures. A small utility around one timer can stay a function. A value with an invariant, a unit that callers convert or derived values is an immutable class with static constructors. A function that works on a class's own data and rules is its method, while a decision of the caller stays with the caller. Decoded API data stays plain, and a class is not a namespace for static functions.
- **Clean up timers and listeners** - Remove them when an interaction ends or starts again, so a late callback can't change a newer one.

### Naming

- **Booleans** - Prefix boolean values with `is`, `has`, `can`, `should` or similar: `shouldUseSingleLine`, not `useSingleLine`.
- **Functions** - Start function names with a verb, so they don't read as values: `findFileInfo`, not `fileInfo`. Components and callback props keep their conventions (`HomeNews`, `onClick`).
- **Constants** - Fixed module-level values such as limits, settings and lookup tables are `SCREAMING_SNAKE_CASE`. Functions and computed values stay camelCase.
- **Time values** - End the name with the unit: `durationMs`, `TIMEOUT_MS`. Options of browser APIs and libraries keep their names.
- **Validation schemas** - PascalCase with `Schema` at the end, although declared with `const`: `ScheduleFilesSchema`.

### Components

- **Don't leak external details into component props** - Components should not know _why_ they're in a certain state, only _that_ they are. Prefer generic prop names (`disabled`) over business-logic names (`isAdmissionClosed`).

### Accessibility

- `role='presentation'`, `aria-hidden`, or `alt=''` on decorative elements
- `aria-label` on elements without text (icon buttons)
- `:focus-visible` for keyboard-only focus outlines

### Styling

Styles live in SCSS modules, `<Component>.module.scss` next to the component or view. `src/global.scss` is only for what every page needs. Its defaults and text classes are in `@layer global`, so any class of a module overrides them. Stylelint checks CSS and SCSS in `src/`.
Shared drawing styles live in `_*.scss` partials at the narrowest common scope and are loaded with `@use`. Sizes that several files must agree on, such as the page width, are in `src/_sizes.scss`.

- **The component's top element uses the class `.root`** when it has styles
- **Keep states and variations with the element they change**, using `.parent… &`. This includes hover, focus, active, modifier classes and pseudo-elements:

  ```scss
  // GOOD: everything about `.preview::after` is in one place
  .preview {
    &::after {
      opacity: 1;

      .root:hover &,
      .root.isActive & {
        opacity: 0.5;
      }
    }
  }

  // BAD: styles of `.preview` are scattered in its parent
  .root {
    &:hover .preview::after,
    &.isActive .preview::after {
      opacity: 0.5;
    }
  }
  ```

- Style variants are modifier classes
- Remove classes that nothing uses. Linters report neither them nor a misspelled `styles.foo`
- **CSS custom properties need a reason.** Use one only for a value that a script or an inline style sets in the browser, or one that descendants must inherit, and give the reason in the comment that disables the lint rule. Don't use them to pass colors, gradients or sizes of a variant from `.root` to a child, or to name a value used once: put each changed declaration with the element it changes, `.face { .root.isCompact & { … } }`. For a fixed value that several rules share, use a SCSS variable
- Don't override styles of a child component from its parent
- Keep selectors simple and flat
- Use mobile-first media queries (`min-width`, not `max-width`)
- Explain magic numbers with a SCSS variable or a comment
- Prefer unitless `line-height` (`1.5`, not `24px`), so it scales with font size. Old pixel values stay until their file changes
- Use `background-color` (not the `background` shorthand) when setting only a solid color
- Avoid wildcard selectors (`> *`). Use specific classes instead
- Don't add CSS properties without a clear purpose
- **Disabled elements**: Prefer `cursor: default` (not `not-allowed`) and `:disabled` (not a `.disabled` class) for native form elements
- **Hover on disabled**: Use `&:hover:not(:disabled)`, so hover styles don't apply to disabled elements
- Static SVG graphics live in `.svg` files next to the component that uses them, even when used once, and are styled through classes inside the file. Gradient stops and the shapes that reference gradients can use SVG presentation attributes. Don't write inline `<svg>` markup, path strings or a component that only draws one

### Error Handling

- **Error messages** - Name the condition (`Connection timeout`) or the step that failed. Don't start them with `Failed to`, because the log message already says that
- **Error classes** - A plain `Error` is enough until code has to tell one failure from another. Then create a specific class next to the code that throws it, named after its component: `ScheduleError`, not `HttpError`
- **Each layer adds new information** - The log message says what the code was trying to do, the error says which step went wrong, and the original error goes into `cause`. Don't repeat one in another
- **Handle once** - Either log an error or propagate it, not both
- **Don't discard promises with `void`** - Catch and log instead: `promise.catch((error) => console.error('Failed to load the schedule', error))`
- **Error variable name** - Use `error`, not `err` or `e`

### Logging

Browser scripts and the build log with `console`.

- **Clear on its own** - A message makes sense without reading the code, and calls things as their components are called: "schedule" for `Schedule`, not "timetable"
- **Levels** - `error` for a failed operation, `warn` when something is degraded but continues, `info` for significant changes that help to understand a later failure. Expected failures aren't errors
- **Changes, not state** - Log when something happens, not the current state on every tick or event
- **Format: "what happened: reason"** - Use a colon only before a reason: `Failed to load the schedule: the server has no folder for it`, but `Opened the schedule`, not `Schedule: opened`. Start failures with `Failed to X`, not `Unable to X`
- **Wording** - Start with the verb for what the code does, in the past tense when finished (`Loaded the schedule`) and as a present participle while running (`Loading the schedule`). Start with the subject for what happens to it, in plain words: `Slide changed from 1 to 2`, not `Slide: 1 -> 2`
- **Searchable** - Every message has a static phrase, and the same event always gets the same message. Pass the error and noisy data as separate arguments: `console.error('Failed to load the schedule', error)`

### Where Code Lives

- **Group by purpose** - A folder holds one feature or concept, and its subfolders hold that concept's parts.
- **One named thing per file** - A file is named after the one thing it holds or the role it plays: `<Component>.tsx`, `<Component>.client.ts`, `<Component>.helpers.ts`. Smaller pieces that several files share go into the shared file their folder already has. A lone helper, constant or type doesn't get a file of its own.
- **Code lives with what it's about** - A helper, constant or type that only one file uses stays in that file. Code several files share sits at the narrowest scope that holds them.
- **Match the code's scope** - Code that knows nothing about a feature is shared, such as `src/components/`. Code that fits one feature stays in its folder, including a component whose look suits only that feature.
- **Follow the existing structure** - New code uses the folders and file names its surroundings already have, where they follow these rules.

### Linters

ESLint and Stylelint check many of the rules above. Hooks in `.agents/hooks/` format a file right after a coding agent edits it, but they stay silent about what they can't fix, so `npm run lint` is still what checks the code.

- Fix violations instead of disabling rules. If a rule doesn't fit the project, turn it off in the config with a reason

## Storybook

- Put stories next to the component in `<Component>.stories.tsx`. `.storybook/preview.tsx` adds the site's stylesheets
- Parents set the width, the background and defaults of text. Recreate them with a decorator from `.storybook/decorators.tsx`. They must match the markup of `App.tsx` and `SiteHeader.tsx`
- `parameters.site.pathname` sets the current path, and `parameters.site.hasClientScript` runs `src/client.ts` after the component renders
- Put at most one story with `hasClientScript` in a file, and put it last, because the client script runs once per page and Vitest uses one page per file
- Steps for `play` functions are in `.storybook/play.ts`. `waitUntilShown` also waits until an animation is over and checks that nothing covers the element, so prefer it to `toBeVisible`. Use `forceHover` and `forceActive` for `:hover` and `:active` styles. Simulated pointer events alone don't activate these states
- Stories are for components. A whole page gets one, next to its view, only when the story has steps that need the page, such as opening its accordions

## Testing

- **Unit tests** run in Node.js and go next to the source file in `<File>.test.ts(x)`. Tests that need a DOM start with `// @vitest-environment jsdom`. Never put tests into `src/pages/`, because Astro turns every file there into a page
- **Stories** are tests in Chromium without extra code: each must render without errors and pass accessibility checks. For behaviour that needs a real browser, such as sizes and animations, add a `play` function. The client script has already run when `play` starts, but wait for anything it delays with `waitFor`
- **Check the users of a component too.** After changing one, look at the stories of the components that use it, not only at its own
- **Test logic and behaviour**: what visitors or other code can notice, not implementation details
- **Test interruptions of interactions**: a newer click, a late callback and cleanup, in the class that handles them
- **Test each decision once**, where it's made. Don't test that React rendered a prop, that a library works or that a constant equals itself. A component that only maps props to markup needs no test file, and coverage is no reason to add one
- **Mocks are as strict as what they replace.** If the real call rejects unknown input, so does the mock. Otherwise it hides the mistake it should catch. Take the accepted values from the real source where the test can read it
- **Sample data** that several tests or stories share goes into `<Owner>.fixtures.ts` next to them
- **No outside services.** The browser in tests reaches only `localhost`, and unit tests stub `fetch`.
- **Break the code once** to see that a new test fails

### Accessibility Checks

Violations fail the test. If legacy markup can't be fixed in the same change, turn off only the broken rule and only in that story:

```tsx
parameters: {
  // @todo Name the link, then remove
  a11y: { config: { rules: [{ id: 'link-name', enabled: false }] } },
},
```

## Verifying Changes

Tests cover only a part of the site. After a change:

1. Run `npm run verify`. While working, its parts are faster on their own.
2. Open the affected pages from `npm run serve` in a browser and check the console for new errors.
3. If you touched shared markup, styles or scripts, also check the home page sliders, the schedule popup in the top bar, the accordions on `/entrant/entrance/` and `/business-college/entrance/`, and the active menu items.

## Git & PR Workflow

### Branch Naming

`feature/{feature-name}` or `hotfix/{description}`

### Commits

[Semantic Commit Messages](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716), with a scope where it helps: `feat(teasers): update teasers`

- Organize changes into relevant standalone commits with a readable history
- Focus on **what** changed and **why**. Don't list changed files
- Don't amend commits that were already pushed, unless asked to

### Pulling Upstream

- Rebase a branch that only you use. Merge the base branch instead when others work on the branch or other pull requests are stacked on it, because a rebase would rewrite commits they have

### Pull Requests

- Keep them small and focused. Don't mix features with refactoring
- Title them like commits: `feat(teasers): update teasers`
- Assign the pull request to whoever requested the work. Request a review only when asked to
- CI runs the checks of `npm run verify` for every pull request
- The description is a self-contained, high-level summary:

  - **What changed**: the effect on the site, not code mechanics
  - **Why**: the goal behind the change
  - **Technical details**: only for decisions that aren't obvious from the diff, tricky edge cases or non-obvious implications
  - **Testing**: how the change was checked
  - **Scope boundaries**: what's intentionally left out or deferred
  - **Review focus**: parts that need a careful look
  - **Context links**: related issues, pull requests, documents or designs. Summarize what matters, so nobody has to open them
  - **Visuals**: screenshots for visible changes

- Update the title and description when pushing changes that affect the scope. Read the current description again before editing, so you don't override someone's edits
- When addressing review comments, reply with a message starting with `code: ` explaining what was done and why
