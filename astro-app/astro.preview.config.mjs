// Local preview config: uses Node adapter so "astro preview" works.
// Netlify is parked (deploy/netlify/) and the Vercel adapter has no preview mode,
// so this swaps in the Node adapter for production-like local testing.
// Deployment uses the default astro.config.mjs (Vercel).
import baseConfig from "./astro.config.mjs";
import node from "@astrojs/node";
import { defineConfig } from "astro/config";

export default defineConfig({
  ...baseConfig,
  adapter: node({ mode: "standalone" }),
});
