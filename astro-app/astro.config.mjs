// Loading environment variables from .env files
// https://docs.astro.build/en/guides/configuring-astro/#environment-variables
import { loadEnv } from "vite";
import { Features } from "lightningcss";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import astrobook from 'astrobook';

const __dirname = dirname(fileURLToPath(import.meta.url));

const {
  PUBLIC_SANITY_STUDIO_PROJECT_ID,
  PUBLIC_SANITY_STUDIO_DATASET,
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
  PUBLIC_SANITY_STUDIO_URL,
} = loadEnv(import.meta.env.MODE, __dirname, "");
import sanity from '@sanity/astro'
import { defineConfig, envField, passthroughImageService } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";

// Different environments use different variables
const projectId = PUBLIC_SANITY_STUDIO_PROJECT_ID || PUBLIC_SANITY_PROJECT_ID;
const dataset = PUBLIC_SANITY_STUDIO_DATASET || PUBLIC_SANITY_DATASET;

// Adapter: Vercel only. The Netlify adapter is parked in deploy/netlify/
// (not installed, not part of the build); see deploy/netlify/RESTORE.md.
// https://docs.astro.build/en/guides/server-side-rendering/#adding-an-adapter
function selectAdapter() {
  return vercel({
    // edgeMiddleware: false → run middleware inside the Node serverless render
    // function, NOT as a Vercel Edge Function (V8 isolate).
    //
    // Why: with edgeMiddleware: true, Astro bundles the middleware (and its
    // transitive deps, including Astro internals) into a single edge worker.
    // Some of those internals invoke `WebAssembly.compile()` at module init,
    // which the Vercel Edge runtime forbids ("Wasm code generation disallowed
    // by embedder") — the middleware then crashes silently, AB cookies never
    // get set, geo never resolves, and `Vary: x-ab-variant` is never emitted,
    // breaking CDN cache sharding entirely. Running middleware in Node sidesteps
    // the WASM restriction. Cost: middleware adds a few ms to the SSR function
    // cold path instead of running at the edge — acceptable for now; revisit
    // once the WASM-importing dep is identified and removed.
    edgeMiddleware: false,
    // Image optimisation is opt-in; leaving disabled for now to avoid surprise
    // billing during the comparison phase. Flip to `true` after we benchmark.
    imageService: false,
    // Surface Web Vitals in the Vercel dashboard at no extra runtime cost.
    webAnalytics: { enabled: false },
  });
}

// https://astro.build/config
export default defineConfig({
  // Server output is required for SSR and visual editing
  output: 'server',
  // One URL per page, no trailing slash: "/about/" redirects to "/about", as on
  // the live site. The Vercel adapter turns this into the redirect rule, so do
  // not also set trailingSlash in vercel.json.
  trailingSlash: 'never',
  adapter: selectAdapter(),
  // Astro 7 defaults to 'jsx' whitespace rules, which drop spaces between
  // elements on separate lines and visibly join inline text across many existing
  // components. `true` is the closer match to the Astro 6 output, but not exact:
  // it can keep indentation inside or beside an inline element as a visible space
  // (e.g. inside a text link). Where that shows, write the markup on one line.
  compressHTML: true,
  // Passthrough image service: don't bundle `sharp`. Avoids the Vercel adapter's
  // esbuild step choking on Sharp's `node:` prefix imports, and matches our
  // decision to skip platform image optimisation during the comparison phase.
  // All <Image> tags will pass src/width/height through verbatim — the source
  // (Sanity CDN) already serves optimised images via URL params.
  image: {
    service: passthroughImageService(),
  },
  // Server-only secrets, read at request time via `astro:env/server` instead of
  // being inlined into the server bundle at build time (Astro 6 inlines every
  // `import.meta.env.*`). All optional: the code already handles each one being
  // unset, and a required var would fail the build/server when missing.
  // PUBLIC_* variables stay on import.meta.env — they're meant to be inlined.
  env: {
    schema: {
      // Sanity Viewer token: draft reads + preview-URL secret validation.
      SANITY_API_READ_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Key for signing the draft-mode cookie (falls back to one derived from the read token).
      SANITY_PREVIEW_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Shared secret of the Sanity webhook that calls /api/revalidate.
      SANITY_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Staging sign-in. The gate stays off until all three are set.
      // SITE_ACCESS_EMAILS is a comma-separated allowlist of exact addresses.
      SITE_ACCESS_EMAILS: envField.string({ context: 'server', access: 'secret', optional: true }),
      SITE_ACCESS_PASSWORD: envField.string({ context: 'server', access: 'secret', optional: true }),
      SITE_ACCESS_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Vercel cache purge (/api/revalidate).
      VERCEL_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      VERCEL_PROJECT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      VERCEL_TEAM_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Netlify cache purge (Netlify is parked; skipped when unset).
      NETLIFY_CACHE_PURGE_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      NETLIFY_SITE_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Chatbot model server (/api/chat).
      OLLAMA_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  checker: {
    typescript: false,
  },
  vite: {
    plugins: [],
    // Lightning CSS rewrites `@container (min-width: …)` to range syntax even
    // with the cssTarget below; this makes it lower range syntax instead.
    css: {
      lightningcss: { include: Features.MediaRangeSyntax },
    },
    // Production build: minify JS/CSS (default true; set explicitly so it's guaranteed).
    // Vite 8 minifies with Oxc by default; 'esbuild' would need esbuild as a direct dependency.
    build: {
      minify: true,
      cssMinify: true,
      // Keep the CSS browser support the Astro 6 (Vite 7) build had. With Vite 8's
      // newer default, Lightning CSS rewrites `(min-width: …)` to `(width>=…)`,
      // which Safari before 16.4 ignores, dropping every responsive rule.
      cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    },
  },
  integrations: [
    sanity({
      projectId,
      dataset,
      useCdn: true, // Enable CDN for faster reads of published content
      apiVersion: "2024-12-08", // Set to date of setup to use the latest API version
      // No studioBasePath - using standalone studio
      stega: {
        // Dev always points to the local studio so visual-editing "Open in
        // Studio" links don't escape to production. In prod, use the env var
        // (set on Vercel/Netlify) and fall back to the canonical studio host.
        // Detect dev via the Astro CLI command (`dev`/`preview`) — more reliable
        // than NODE_ENV, which isn't always set when astro.config is loaded.
        studioUrl: (process.argv.includes('dev') || process.argv.includes('preview'))
          ? 'http://localhost:3333'
          : (PUBLIC_SANITY_STUDIO_URL || process.env.PUBLIC_SANITY_STUDIO_URL || 'https://roller-software.sanity.studio'),
      },
    }),
    react(), // Required for visual editing
    // Astrobook: only include in dev/preview — adds ~11 MB to production build (storybook pages,
    // story JS bundles, Google Fonts CSS import). Excluding it from production builds reduces
    // deploy size from ~17 MB to ~6 MB and removes the Google Fonts @import from the CSS bundle.
    ...(process.env.NODE_ENV === 'production' ? [] : [
      astrobook({
        directory: 'src/stories',
        subpath: '/storybook',
        css: ['./src/styles/index.css', './src/styles/storybook.css'],
      }),
    ]),
  ],
});
