# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

Public website of the Poltava Institute of Business (pib.edu.ua): about 90 static pages in Ukrainian, ported from Joomla 2.5. Astro builds them from React components written in TSX. All content is written by hand in TSX; there is no CMS.

React runs only at build time. The browser gets plain HTML and one small bundle built from `src/client.ts`.

## Development Commands

```bash
npm start                  # Development server on port 3000
npm run build              # Production build into dist/
npm run serve              # Serve the production build on port 3000
npm run check:types        # All type checks
npm run check:types:ts     # Only `.ts` and `.tsx`, with TypeScript 7
npm run check:types:astro  # Only `tsconfig.astro.json`, including `.astro`, with TypeScript 6
npm run lint               # ESLint, Stylelint and Prettier
npm run lint:fix           # The same, with automatic fixes
npm run format             # Only Prettier
npm test                   # All tests
npm run test:unit          # Only unit tests
npm run test:unit:watch    # Unit tests in watch mode
npm run test:stories       # Only stories, in Chromium
npm run screenshots:save   # Take screenshots of all stories
npm run screenshots:compare # Compare all stories with the saved screenshots
npm run storybook          # Storybook on port 6006
npm run build:storybook    # Static Storybook in storybook-static/, only to check that it builds
```

Prefer npm scripts from `package.json` to running tools directly.

Two TypeScript versions are installed on purpose: `@typescript/native` is TypeScript 7 and checks the code, while `typescript` stays on version 6 because `@astrojs/check` and `typescript-eslint` don't support 7 yet.

`tsconfig.json` only lists the projects below, so `check:types:ts` needs `tsc --build`. Shared options are in `tsconfig.base.json`. The configs only check types: Astro, Vite and Storybook do the building.

| Project                 | Files                                                                | Can use                     |
| ----------------------- | -------------------------------------------------------------------- | --------------------------- |
| `tsconfig.site.json`    | Everything in `src/` that isn't listed below                         | Neither the DOM nor Node.js |
| `tsconfig.browser.json` | `src/client.ts`, `*.client.ts` and files they share with views       | The DOM                     |
| `tsconfig.astro.json`   | `src/pages/`, `src/middleware.ts`                                    | Node.js, Astro's modules    |
| `tsconfig.test.json`    | Unit tests, stories, `.storybook/`                                   | The DOM, Node.js            |
| `tsconfig.tooling.json` | `*.config.ts`, `stylelint/`, `vite/`, Node.js files of `.storybook/` | Node.js                     |

- Components can use neither the DOM nor Node.js, because they render in Node.js during the build and in a browser in Storybook
- `site` and `browser` can't import files of other projects. If both need a file, add it to `include` of `tsconfig.browser.json`, so it's checked in both environments
- ESLint fails on a TypeScript file that belongs to no project. Tool configs are written in TypeScript where the tool can load it

Photos of the gallery are about 1 GB, `public/` is about 250 MB, and every build copies both to `dist/`. Don't keep extra copies of `dist/`. Linters skip `public/`.

## Architecture

| Path                        | Purpose                                                                 |
| --------------------------- | ----------------------------------------------------------------------- |
| `src/views/`                | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/` |
| `src/components/`           | Components that views and the page frame use                            |
| `src/App.tsx`               | Page frame: header, footer and content wrappers                         |
| `src/routes.ts`             | List of views, used for pages and the sitemap                           |
| `src/client.ts`             | Entry of the browser bundle                                             |
| `src/pages/[...path].astro` | HTML document of every page                                             |
| `src/global.scss`           | Fonts, defaults of elements and classes for plain text                  |
| `src/assets/`               | Images that both components and views use, gallery photos and fonts     |
| `vite/`                     | Vite plugin that makes previews of photos                               |
| `public/`                   | Files copied to the site as they are                                    |

- **Write TSX, not `.astro`.** `src/pages/[...path].astro` is the only `.astro` file. It exists because Astro can't route to `.tsx` and adds bundled scripts and styles only to a document written in `.astro`.
- **A view** exports a component by default and its own `title`. The build fails without a title.
- **Hooks with effects or state and event handlers do nothing**, because components never run in the browser. Put behaviour into `<Component>.client.ts` next to the component and import it in `src/client.ts`. Every page loads that bundle, so check that the elements exist before using them. An error in one module stops the modules after it.
- **Scripts find elements by `data-` attributes**, such as `data-teaser`, never by classes or by IDs written in the script. Styles don't use these attributes. Name them after what the element is, not after what the script does. State lives in attributes that assistive technology knows, such as `aria-expanded`, `aria-current`, `hidden` and `inert`, and both scripts and styles may use them. For any other state, a script sets an attribute that starts with `data-is-`.
- **Content stays reachable without scripts.** Mark content that a script opens with `data-shown-without-script`, and the document shows it when `src/client.ts` can't run or breaks.
- **Stories and tests** (`*.stories.tsx`, `*.test.tsx`) are excluded from pages in `src/routes.ts`.
- **The current path** comes from `PathnameContext` and has no trailing slash, like links in the menus. Pages are built with the active links already marked.

### Files in `public/`

- Pages load no scripts, styles or images of components from `public/`, only documents and a few photos. Keep it so.
- Files without references in the code may still have links from other sites. Don't delete or rename anything in `public/media` or `public/images` unless asked to.

### Images

- Images live in an `assets` folder next to the components that use them, or in the closest folder that holds all of these components. Name them in Latin letters without spaces.
- **Import images with `?url`**: `import logo from './assets/Header/logo.png?url'`. It gives a URL string everywhere, while Astro turns an import without `?url` into an object, so ESLint rejects it. A wrong path fails the build. Use the same import for links to full-size images.
- **Gallery albums** are in `src/assets/gallery/`, named like their view. They hold only originals, which open when a visitor clicks a photo. `<album>.photos.ts` next to the view lists file names in the order of the album. The build fails if a file is missing, listed twice or isn't in the list. The list has its own file because `src/views/other/gallery.tsx` counts photos with it. If it imported the view instead, its story would load every photo.
- **Previews of photos aren't in the repository.** `vite/photoPreviews.ts` makes them from originals: `photo.jpg?preview` is 162×140 pixels for album pages and news, `photo.jpg?square-preview` is 121×121 for album covers and the home page. Both are cropped around the centre. A build takes a few seconds to make them all, so there's no cache. Tools that load images need this plugin in their Vite config, otherwise they show originals instead of previews.
- **`sharp` must stay on the version that Astro installs** (`npm ls sharp`). Update it only together with Astro, otherwise two versions are installed.
- **To add a photo**, put the original into the folder of its album and add its name to `<album>.photos.ts`.
- **To add an album**, create its folder, and a view and a list in `src/views/other/gallery/category/` with the same name, using another album as an example. Then add an `AlbumCard` with a `?square-preview` cover to `src/views/other/gallery.tsx`.
- Visitors can download originals with everything stored in them. Remove the location from new photos before adding them.
- `public/` keeps documents and images that nothing uses.

### URLs

Keep existing URLs of pages and documents, including the trailing slash, `/sitemap.xml` and `/404.html`. Many file names are Cyrillic and contain spaces. The site is built and hosted on Linux, where names are case-sensitive, unlike on macOS.

IDs of page sections, such as `#opinions` or `#contacts-other`, are targets of links, also from other sites. Keep them, but style with classes. Headers, footers and wrappers don't need one.

## Code Guidelines

### Always Do

- Read files before modifying them and understand the existing code first
- Use `zod` to validate unknown input, such as API responses. Import `zod/mini` in code for the browser to keep the bundle small
- Create a story file next to every new component
- Check a pattern in legacy code before copying it: much of it doesn't follow these rules
- Keep changes within the task's scope
- Give temporary solutions and workarounds a `@todo` comment with the reason, the intended fix and when to remove them
- Add a comment explaining the reason for every `preventDefault()` or `stopPropagation()` call

### When Removing Code

Check if removed functions, constants and types are used elsewhere and clean them up if not. Recursively check if cleaned-up code can also be removed.

### When Renaming

Keep one term per concept everywhere: component, prop, CSS class, element ID, file name. TypeScript doesn't read CSS or `data-` attributes that scripts look for, so a rename that stops at type-checked files compiles and then fails in the browser. Search for the raw string across every file type before calling the rename done.

### Never Do

- Introduce security vulnerabilities (XSS, injection, OWASP top 10)
- Skip TypeScript types or use `any` without justification
- Commit `.env` files or secrets. The repository is public
- Commit changes of instruction files, such as `AGENTS.md`, unless asked to
- Push directly to `master`: it deploys to production

### Prefer

- **Dumb components** - Presentational components that get everything through props
- **Proper HTML elements** - `<button>` and `<input>` over divs with handlers
- **Early returns** - Use them instead of `else if` chains for cleaner control flow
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

- **Avoid type casting** - Fix the types instead of using `as Type`. Casting should be the last resort.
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
- **Classes for state and values** - State with a lifecycle (changing fields, timers, listeners) is a class, not module-level `let` variables or a factory returning closures. A small utility around one timer can stay a function. A function that works on a class's own data and rules is its method, while a decision of the caller stays with the caller. Decoded API data stays plain, and a class is not a namespace for static functions.
- **Clean up timers and listeners** - Remove them when an interaction ends or starts again, so a late callback can't change a newer one.

### Naming

- **Booleans** - Prefix boolean values with `is`, `has`, `can`, `should` or similar: `shouldShowSidebar`, not `showSidebar`.
- **Functions** - Start function names with a verb, so they don't read as values: `findFileInfo`, not `fileInfo`. Components and callback props keep their conventions (`FrontNews`, `onClick`).
- **Constants** - Fixed module-level values such as limits, settings and lookup tables are `SCREAMING_SNAKE_CASE`. Functions and computed values stay camelCase.

### Components

- **Don't leak external details into component props** - Components should not know _why_ they're in a certain state, only _that_ they are. Prefer generic prop names (`disabled`) over business-logic names (`isAdmissionClosed`).

### Accessibility

- `role='presentation'`, `aria-hidden`, or `alt=''` on decorative elements
- `aria-label` on elements without text (icon buttons)
- `:focus-visible` for keyboard-only focus outlines

### Styling

Styles live in SCSS modules, `<Component>.module.scss` next to the component or view. `src/global.scss` is only for what every page needs. Its defaults and text classes are in `@layer global`, so any class of a module overrides them. Stylelint checks CSS and SCSS in `src/`.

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

- Style variants are modifier classes, such as `.isActive` above
- **CSS custom properties need a reason.** Use one only when plain CSS can't do the job otherwise: for a value that a script or an inline style sets in the browser, or one that descendants must inherit. Don't use them to pass colors, gradients or sizes of a variant from `.root` to a child, or to name a value used once. Put each changed declaration with the element it changes: `.face { .root.isCompact & { … } }`. For a fixed value that several rules share, use a SCSS variable
- Don't override styles of a child component from its parent
- Keep selectors simple and flat
- Use mobile-first media queries (`width >= 600px`, not `width < 600px`)
- Explain magic numbers with a SCSS variable or a comment
- Prefer unitless `line-height` (`1.5`, not `24px`), so it scales with font size
- Use `background-color` (not the `background` shorthand) when setting only a solid color
- Avoid wildcard selectors (`> *`). Use specific classes instead
- Don't add CSS properties without a clear purpose
- **Disabled elements**: Prefer `cursor: default` (not `not-allowed`) and `:disabled` (not a `.disabled` class) for native form elements
- **Hover on disabled**: Use `&:hover:not(:disabled)`, so hover styles don't apply to disabled elements
- Static SVG graphics live in `.svg` files next to the component that uses them, even when used once. Don't write them as inline `<svg>` markup or path strings. Style them through classes inside the `.svg` file, and don't create a component that only draws one

### Error Handling

- **Error messages** - Name the condition (`Connection timeout`) or the step that failed. Don't start them with `Failed to`, because the log message already says that
- **Handle once** - Either log an error or propagate it, not both
- **Don't discard promises with `void`** - Catch and log instead: `promise.catch((error) => console.error('Failed to load the schedule', error))`. `void` is fine in tests and stories
- **Error variable name** - Use `error`, not `err` or `e`

### Logging

Browser scripts and the build log with `console`.

- **Clear on its own** - A message makes sense without reading the code
- **Levels** - `error` for a failed operation, `warn` when something is degraded but continues, `info` for significant changes that help to understand a later failure. Expected failures aren't errors
- **Changes, not state** - Log when something happens or changes, not the current state on every tick or event
- **Format: "what happened: reason"** - Use a colon only before a reason: `Failed to load the schedule: the server has no folder for it`, but `Opened the schedule`, not `Schedule: opened`. Start failures with `Failed to X`, not `Unable to X`
- **Actions and events** - Start with the verb for what the code does (`Opened the schedule`) and with the subject for what happens to it (`Slide changed from 1 to 2`)
- **Tense** - Past for finished actions (`Loaded the schedule`), present participle for running ones (`Loading the schedule`). Describe transitions in plain words: `Slide changed from 1 to 2`, not `Slide: 1 -> 2`
- **Searchable** - Every message has a static phrase, and the same event always gets the same message. Pass the error and noisy data as separate arguments: `console.error('Failed to load the schedule', error)`
- **Names** - Call things as their components are called: "schedule" for `Schedule`, not "timetable"

### Where Code Lives

- **Group by purpose** - A folder holds one feature or concept, and its subfolders hold that concept's parts.
- **One named thing per file** - A file is named after the one thing it holds or the role it plays: `<Component>.tsx`, `<Component>.client.ts`, `<Component>.helpers.ts`. Smaller pieces that several files share go into the shared file their folder already has. A lone helper, constant or type doesn't get a file of its own.
- **Code lives with what it's about** - A helper, constant or type that only one file uses stays in that file. Code several files share sits at the narrowest scope that holds them.
- **Match the code's scope** - Code that knows nothing about a feature is shared, such as `src/components/`. Code that fits one feature stays in its folder, including a component whose look suits only that feature.
- **Follow the existing structure** - New code uses the folders and file names its surroundings already have, where they follow these rules.

### Linters

- Fix violations instead of disabling rules. If a rule doesn't fit the project, turn it off in the config with a reason
- `eslint.config.ts` turns off some accessibility rules for listed files with legacy markup. Remove a file from the list when its markup is fixed, and don't add new ones

## Storybook

- Put stories next to the component in `<Component>.stories.tsx`. `.storybook/preview.tsx` adds the site's stylesheets
- Parents set the width, the background and defaults of text. Recreate them with a decorator from `.storybook/decorators.tsx`. They must match the markup of `App.tsx` and `OtherHeader.tsx`
- `parameters.site.pathname` sets the current path
- `parameters.site.hasClientScript` runs `src/client.ts` after the component renders, as on the site. The page reloads when such a story closes, because client scripts run once per page
- Put at most one story with `hasClientScript` in a file, and put it last. Vitest uses one page per file without reloading it, so the client script runs only once
- Steps for `play` functions are in `.storybook/play.ts`. `waitUntilShown` also waits until an animation is over and checks that nothing covers the element, so prefer it to `toBeVisible`. `forceHover` shows `:hover` styles, which `userEvent.hover` doesn't
- Stories of whole pages live next to the view. Add one only for markup or styles that no other story has

## Testing

Vitest runs two projects from `vitest.config.ts`: `unit` in Node.js and `storybook` in Chromium. `test:stories` needs the browser from `npx playwright install --only-shell chromium`.

- **Unit tests** go next to the source file in `<File>.test.ts(x)`. Tests that need a DOM start with `// @vitest-environment jsdom`. Never put tests into `src/pages/`, because Astro turns every file there into a page
- **Stories** are tests without extra code: each must render without errors and pass accessibility checks. For behaviour that needs a real browser, such as sizes and animations, add a `play` function. The client script has already run when `play` starts, but wait for anything it delays with `waitFor`
- **Check the users of a component too.** After changing one, look at the stories of the components that use it, not only at its own
- **Test logic and behaviour**: what visitors or other code can notice, not implementation details
- **Test each decision once**, where it's made. Don't test that React rendered a prop, that a library works or that a constant equals itself. A component that only maps props to markup needs no test file, and coverage is no reason to add one
- **Mocks are as strict as what they replace.** If the real call rejects unknown input, so does the mock. Otherwise it hides the mistake it should catch. Take the accepted values from the real source where the test can read it
- **Sample data** that several tests or stories share goes into `<Owner>.fixtures.ts` next to them
- **No outside services.** The browser in tests reaches only `localhost`, and unit tests stub `fetch`.
- **Break the code once** to see that a new test fails

### Accessibility Checks

Violations fail the test, because a report that fails nothing isn't visible in the console or CI. If legacy markup can't be fixed in the same change, turn off only the broken rule and only in that story:

```tsx
parameters: {
  // @todo Name the link, then remove
  a11y: { config: { rules: [{ id: 'link-name', enabled: false }] } },
},
```

## Verifying Changes

Tests cover only a part of the site. After a change:

1. Run `npm run check:types`, `npm run lint`, `npm test` and `npm run build`. If you touched components, stories or styles, also run `npm run build:storybook`.
2. Open the affected pages from `npm run serve` in a browser and check the console for new errors.
3. If the look shouldn't change, run `npm run screenshots:save` before the change and `npm run screenshots:compare` after it. `README.md` explains the details.
4. If you touched shared markup, styles or scripts, also check the home page sliders, the schedule popup in the top bar, the accordions on `/entrant/entrance/` and `/business-college/entrance/`, and the active menu items.

## Git & PR Workflow

### Branch Naming

`feature/{feature-name}` or `hotfix/{description}`

### Commits

[Semantic Commit Messages](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716), with a scope where it helps: `feat(teasers): update teasers`

- Organize changes into relevant standalone commits with a readable history
- Focus on **what** changed and **why**. Don't list changed files
- Don't amend commits that were already pushed, unless asked to

### Pull Requests

- Keep them small and focused. Don't mix features with refactoring
- CI checks types, lints, runs all tests and builds the site and Storybook for every pull request. Merging to `master` deploys to production
- The description is a self-contained, high-level summary:

  - **What changed**: the effect on the site, not code mechanics
  - **Why**: the goal behind the change
  - **Technical details**: only for decisions that aren't obvious from the diff, tricky edge cases or non-obvious implications
  - **Testing**: how the change was checked
  - **Scope boundaries**: what's intentionally left out or deferred
  - **Review focus**: parts that need a careful look
  - **Visuals**: screenshots for visible changes

- Update the title and description when pushing changes that affect the scope. Read the current description again before editing, so you don't override someone's edits
- When addressing review comments, reply with a message starting with `code: ` explaining what was done and why
