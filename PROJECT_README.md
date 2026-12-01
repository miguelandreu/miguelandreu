# Miguel Andreu — Personal Website

The source code of my personal website. It is a single scrolling page with these sections: Home, Experience, Certifications & courses, Projects and Contact. The site is available in English and Spanish, and it supports light and dark mode.

## Stack

- React 19 with TypeScript, built with Vite.
- One Cloudflare Worker (`worker/index.ts`) that serves the static build. It currently returns 404 for every request, because the site is static.
- Deployment configuration lives in `wrangler.jsonc` (Worker name `miguel-andreu`).

## Commands

- `npm run dev`: start the Vite dev server with hot reload. The Worker runs alongside it.
- `npm run build`: type-check all TypeScript projects (`tsc -b`), then build with Vite.
- `npm run lint`: run ESLint over the repository.
- `npm run preview`: build and serve the production build locally.
- `npm run deploy`: build and deploy to Cloudflare with `wrangler deploy`.
- `npm run cf-typegen`: regenerate `worker-configuration.d.ts` after changing bindings or variables in `wrangler.jsonc`.

There is no test framework configured in this project.

## Where content lives

- Page content (experience, education, certifications, projects, social links, profile) is in typed data files in `src/data/`. Translatable fields use the `Localized<T>` type, so every text needs both `en` and `es` values. A missing translation fails the build.
- UI strings (navigation, headings, button labels) are in `src/i18n/strings.ts`.
- Section order and anchor ids are set in `src/data/sections.ts`.
- Images such as company logos go in `public/logos/`, and certification badges go in `public/badges/`. Reference them by path from the data files.
- The English title and description in `index.html` are used by crawlers. Keep them in sync with `src/data/profile.ts`.

## TypeScript projects

`tsconfig.json` references three projects:

- `tsconfig.app.json`: the React frontend in `src/`.
- `tsconfig.node.json`: the Vite configuration.
- `tsconfig.worker.json`: the Worker in `worker/`. Worker code must not use DOM types.

## Deployment

Pushes to `main` are deployed automatically to Cloudflare through its GitHub integration, as described in the project guidelines. `npm run deploy` can be used to deploy manually. Make sure `npm run lint` and `npm run build` pass before pushing.
