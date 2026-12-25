# ROLLER marketing site

Rebuild of [roller.software](https://www.roller.software): an [Astro](https://astro.build) frontend, rendered on the server, with content managed in [Sanity](https://sanity.io).

| Folder | Contents |
|---|---|
| `astro-app/` | The website. See [`astro-app/README.md`](astro-app/README.md). |
| `studio/` | Sanity Studio: schemas, desk structure and Presentation. |
| `docs/ia/` | Information architecture and page-by-page build notes. |
| `deploy/netlify/` | Parked Netlify setup, not part of any build. |
| `archive/` | Retired Storybook files, not built. |

## Setup

You need Node 24 (`.nvmrc`) and access to the Sanity project.

```bash
npm ci
cp astro-app/.env.example astro-app/.env
cp studio/.env.example studio/.env
```

Fill in both `.env` files. Project ID and dataset are on [sanity.io/manage](https://sanity.io/manage).

- `astro-app/.env` also takes a Viewer token (`SANITY_API_READ_TOKEN`) for draft previews. Each variable is described in [`astro-app/.env.example`](astro-app/.env.example).
- `studio/.env` needs `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`.

`.env` files are ignored by Git. Keep them that way.

## Run

```bash
npm run dev
```

- Site: <http://localhost:4321>
- Studio: <http://localhost:3333>

## Visual editing

Open **Presentation** in the Studio. A local Studio previews `localhost:4321`; the hosted Studio previews the Vercel deployment (override with `SANITY_STUDIO_PREVIEW_URL`).

If it shows "Unable to connect":

1. Check that `SANITY_API_READ_TOKEN` and `PUBLIC_SANITY_VISUAL_EDITING_ENABLED=true` are set in `astro-app/.env`.
2. Check that both `.env` files use the same project ID and dataset.
3. Restart the dev servers, then empty the browser cache and hard reload. Stale dev-server files cause the same message.

## Deploy

The site is hosted on Vercel and the Studio on Sanity. See [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md).
