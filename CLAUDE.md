# CLAUDE.md

Rebuild of the ROLLER marketing site (www.roller.software) as an Astro SSR frontend (`astro-app/`) with a Sanity Studio (`studio/`), in an npm workspaces monorepo on Node 24 (`.nvmrc`).

Setup is in `README.md`, frontend structure in `astro-app/README.md`, hosting in `DEPLOYMENT_GUIDE.md`, and page-by-page planning in `docs/ia/`. When a doc disagrees with the code, the code is correct.

## Commands

Run from the repo root:

```bash
npm ci
npm run dev                               # Astro (4321) and Studio (3333)
npm run build     --workspace=astro-app
npm run check     --workspace=astro-app   # astro check
npm run typecheck --workspace=astro-app   # tsc --noEmit
npm run storybook --workspace=astro-app   # Astrobook at /storybook (dev only)
```

There is no test suite, and the build does not type-check (`checker.typescript: false`). `check` already reports errors on `main`, so compare the count before and after a change.

## Frontend (`astro-app/src`)

- Use the path aliases from `tsconfig.json` (`@components`, `@utils`, `@layouts`, `@templates`, `@styles`, `@types`).
- GROQ queries and result types live in `sanity/`. `utils/sanity.ts` only re-exports them.
- Fetch through `utils/loadQuery.ts` and pass `request: Astro.request`; without it, preview mode is not detected.
- Visual editing adds invisible characters to strings. Clean any string used for comparison, class names, CSS values or URLs (`stegaClean` / `@utils/stega`).
- `pages/[slug].astro` is the catch-all. For a missing document it returns a 404 response; a redirect to `/404` would loop.
- `middleware.ts` owns page cache headers, the staging sign-in gate and A/B cookies.
- On Vercel, `edgeMiddleware` stays `false` (see the comment in `astro.config.mjs`).

## Blocks

Most page sections are standalone blocks: `components/<Name>Block.astro` with helpers in `components/<name>/`. Older column layouts go through `components/blocks/ColumnContent.astro`.

Adding or changing a block usually touches:

1. The schema in `studio/src/schemaTypes/objects/`, registered in `studio/src/schemaTypes/index.ts`.
2. The `sections` list of each document type that allows it.
3. The GROQ projection in every query file under `sanity/queries/` whose page type renders it.
4. The type in `sanity/types.ts`.
5. The component, the `_type` branch in each page or template that renders it, and its story in `stories/`.

A new document type also needs entries in `studio/src/lib/presentation/resolve.ts`, `studio/deskStructure.ts` and the URL map in `pages/api/revalidate.ts`.

## Styling

- `styles/index.css` is the only global CSS entry point. Component styles go in `<style>` blocks.
- Use the design tokens in `styles/` before hardcoding a value.
- There is no Tailwind. The utility classes are the plain CSS in `styles/`; only the classes defined there exist.

## Conventions

- Conventional Commits with a scope, for example `fix(video): ...`.
- Treat Sanity fields as optional; drafts can be partly filled.
- Deploy the Studio only from an up-to-date `main`; an older branch removes newer schema types from the hosted Studio.
- Never commit `.env` files or secrets. Only `.env.example` templates are tracked.
