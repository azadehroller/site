# Netlify (parked)

Netlify hosting is parked here. Nothing in this folder is part of any build:
Astro and Vercel never read it, and Netlify only reads a `netlify.toml` at the
repo root, so the copy here does nothing.

Parked on 2026-12-01, when the site was on Astro 5.18 with `@astrojs/netlify`
6.6.5. It was removed from the build because each Astro major needs a matching
Netlify adapter, and the adapter pulls in Netlify's local dev toolchain
(~160 packages) even though we only deploy to Vercel.

## What's in this folder

| File | What it is |
|---|---|
| `netlify.toml` | The Netlify build command, headers and `/admin` redirect. As it was at the repo root, except for the Studio URL (updated since). |
| `adapter-snippet.mjs` | The Netlify branch of `selectAdapter()` from `astro-app/astro.config.mjs`. |
| `DEPLOYMENT_GUIDE.md` | The old guide for hosting on Netlify (env vars, webhook, cache purge). |

## What stayed in the code

These are harmless on Vercel, so they were left in place and don't need
restoring:

- `astro-app/src/middleware.ts` sets `Netlify-CDN-Cache-Control` and
  `Netlify-Vary` next to the standard cache headers. Vercel ignores them.
- `astro-app/src/pages/api/revalidate.ts` purges Netlify's cache too, but skips
  it when `NETLIFY_CACHE_PURGE_TOKEN` / `NETLIFY_SITE_ID` aren't set.
- `astro-app/src/utils/experiments.ts` reads Netlify's `X-Country` geo header.

## How to bring Netlify back

1. Install the Netlify adapter that matches the site's Astro major
   (check its `astro` peer range with `npm view @astrojs/netlify@<version> peerDependencies`):

   ```bash
   npm install -w astro-app @astrojs/netlify@<version>
   ```

2. Move the config back to the repo root:

   ```bash
   git mv deploy/netlify/netlify.toml netlify.toml
   ```

   Check its `[build] command` still matches how the repo installs
   (currently `npm ci && npm run build --workspace=astro-app`).

3. In `astro-app/astro.config.mjs`, add `import netlify from "@astrojs/netlify";`
   and replace `selectAdapter()` with the version in `adapter-snippet.mjs`,
   keeping the current Vercel options inside its `vercel({...})` call.

4. In the Netlify dashboard, set the env vars listed in `netlify.toml`, and
   re-enable builds if they were stopped.

5. Run `npm run build --workspace=astro-app` with `DEPLOY_TARGET=netlify` to
   check the Netlify build locally before deploying.
