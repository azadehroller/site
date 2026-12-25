# astro-app

The website: Astro with server rendering on Vercel, content from Sanity. Setup is in the [root README](../README.md).

## Stack

| Tool | Purpose |
|---|---|
| [Astro](https://astro.build) | Framework and file-based routing |
| [Sanity](https://sanity.io) | CMS and visual editing |
| Plain CSS (`src/styles/`) | Design tokens and utility classes |
| [React](https://react.dev) | Sanity visual editing only |
| [GSAP](https://gsap.com), lottie-web | Animation |
| [Vercel](https://vercel.com) | Hosting |
| [Astrobook](https://astrobook.dev) | Component stories (dev only) |

## Commands

```bash
npm run dev          # dev server at localhost:4321
npm run storybook    # stories at /storybook
npm run build        # production build
npm run preview      # build with the Node adapter and serve it locally
npm run check        # astro check
npm run typecheck    # tsc --noEmit
```

## Source layout

```
src/
├── pages/         routes; api/ holds the endpoints, _debug/ is blocked outside dev
├── templates/     page bodies shared by or too large for their routes
├── layouts/       Layout.astro: head, header, footer, SEO
├── components/    *Block.astro page sections, each with a helper folder
│   ├── blocks/    column-layout blocks, dispatched by ColumnContent.astro
│   ├── blog/      Portable Text renderers for posts
│   ├── globals/   header, footer and other site-wide parts
│   └── ui/        shared primitives
├── sanity/        GROQ queries (queries/) and result types
├── utils/         query loading, preview and access cookies, SEO, geo, A/B
├── styles/        index.css is the single entry point
├── stories/       Astrobook stories
└── middleware.ts  cache headers, staging sign-in, A/B cookies, geo
```

Use the path aliases in [`tsconfig.json`](tsconfig.json) (`@components`, `@utils`, `@layouts`, `@templates`, `@styles`, `@types`) instead of long relative imports.

## Data and rendering

Routes fetch from `@utils/sanity` and render `Layout.astro`. All page queries go through `utils/loadQuery.ts`, which caches published content in memory and switches to drafts when the signed preview cookie is present. Pass `Astro.request` so it can tell.

A page document holds a `sections` array, and the route or template renders a component for each section's `_type`.

## Third-party scripts

Analytics, consent and similar scripts run only on the production hostname (`utils/host.ts`). Set `PUBLIC_ENABLE_THIRD_PARTY_SCRIPTS=true` to force them on elsewhere.
