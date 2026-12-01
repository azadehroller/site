// PARKED — not imported anywhere, not part of any build.
//
// This is the Netlify part of `selectAdapter()` as it was in
// astro-app/astro.config.mjs before Netlify was parked (Astro 5,
// @astrojs/netlify 6.6.5). See RESTORE.md for how to put it back.

import netlify from "@astrojs/netlify";
import vercel from "@astrojs/vercel";

// Adapter selection — supports running on both Vercel (primary) and Netlify (fallback).
// Detection order:
//   1. DEPLOY_TARGET env var (manual override: "vercel" | "netlify")
//   2. process.env.VERCEL  → set automatically on Vercel builds
//   3. process.env.NETLIFY → set automatically on Netlify builds
//   4. Default → Vercel (primary host)
// https://docs.astro.build/en/guides/server-side-rendering/#adding-an-adapter
function selectAdapter() {
  const target =
    (process.env.DEPLOY_TARGET || '').toLowerCase() ||
    (process.env.VERCEL ? 'vercel' : '') ||
    (process.env.NETLIFY ? 'netlify' : '') ||
    'vercel';

  if (target === 'netlify') {
    return netlify({
      edgeMiddleware: true, // Use Edge Functions for faster cold starts (~50ms vs ~2s)
    });
  }

  return vercel({
    // ...the Vercel options currently in astro.config.mjs
  });
}
