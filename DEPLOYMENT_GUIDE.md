# Deployment guide

| Part | Host |
|---|---|
| Website (`astro-app/`) | Vercel |
| Studio (`studio/`) | Sanity: <https://roller-software.sanity.studio> |

Netlify is parked. See [`deploy/netlify/RESTORE.md`](deploy/netlify/RESTORE.md).

## Website (Vercel)

Pushing to `main` deploys the site. Check a change on a Vercel preview deployment before merging it.

The project's root directory is `astro-app/`. [`astro-app/vercel.json`](astro-app/vercel.json) sets the install command (run from the repo root so workspaces resolve), the build command, the `/admin` redirect to the Studio, and response headers.

### Environment variables

Set these in the Vercel project. [`astro-app/.env.example`](astro-app/.env.example) and the `env.schema` block in [`astro-app/astro.config.mjs`](astro-app/astro.config.mjs) are the reference.

| Variable | Needed for |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` | All content. Read at build time. |
| `PUBLIC_SANITY_STUDIO_URL` | "Open in Studio" links. |
| `PUBLIC_SANITY_VISUAL_EDITING_ENABLED` | Presentation. |
| `SANITY_API_READ_TOKEN` | Draft previews. |
| `SANITY_PREVIEW_SECRET` | Signing the preview cookie (derived from the read token if unset). |
| `SANITY_WEBHOOK_SECRET`, `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID` | Cache refresh after publishing. |
| `SITE_ACCESS_EMAILS`, `SITE_ACCESS_PASSWORD`, `SITE_ACCESS_SECRET` | Staging sign-in wall. It is on only when all three are set. |
| `OLLAMA_URL` | Chat widget. |

`PUBLIC_*` values are built into the output, so redeploy after changing one.

### Cache refresh webhook

`/api/revalidate` clears the query cache and marks Vercel's `sanity` cache tag stale.

In [sanity.io/manage](https://sanity.io/manage), under API → Webhooks, the webhook needs:

- URL: `https://<site host>/api/revalidate`
- Triggers: create, update and delete
- Filter: the document types listed in the header comment of [`astro-app/src/pages/api/revalidate.ts`](astro-app/src/pages/api/revalidate.ts)
- Projection that includes `_type`, `_id` and `slug`
- Secret: the same value as `SANITY_WEBHOOK_SECRET`

When you add a page type, add it to the webhook filter as well.

## Studio

From an up-to-date `main`:

```bash
npm run deploy --workspace=studio
```

The deploy replaces the hosted schema, so deploying from an older branch removes newer document and block types from the Studio. The target app is pinned by `appId` in [`studio/sanity.cli.ts`](studio/sanity.cli.ts).

## Before go-live

- `vercel.json` sends `X-Robots-Tag: noindex` on every route. Remove it for the production domain when the site should be indexed.
- Remove the staging sign-in variables, or the site stays behind the wall.
