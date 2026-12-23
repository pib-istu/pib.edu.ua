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
```

## Structure

| Path                            | Purpose                                                                 |
| ------------------------------- | ----------------------------------------------------------------------- |
| `src/views/`                    | Pages. The file path is the URL: `views/pib/about.tsx` is `/pib/about/` |
| `src/components/`               | React components, rendered to HTML at build time                        |
| `src/components/**/*.client.ts` | Behaviour of components in the browser, loaded through `src/client.ts`  |
| `src/App.tsx`                   | Header, footer and page frame                                           |
| `src/pages/`                    | Astro routes: the HTML document for all views and `sitemap.xml`         |
| `public/`                       | Files copied to the site as they are, including legacy CSS and scripts  |

To add a page, add a file to `src/views/`. It exports a component by default and, optionally, a `title` and a `Head` component with extra elements for `<head>`.

React runs only during the build, so hooks such as `useEffect` and event handlers do nothing on the site. Put browser behaviour into a `*.client.ts` file next to the component and import it in `src/client.ts`.

## Deployment

Every push to `master` is built and deployed to production by [GitHub Actions](.github/workflows/build.yaml). Pull requests are only built.
