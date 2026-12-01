// Temporary fix: @astrojs/vercel 7.x only knows Node 18 and 20, so when the
// build runs on Node 24 it writes "nodejs18.x" into the function config, and
// Vercel rejects that runtime as retired. This rewrites the runtime to match the
// Node version the build ran on (set by "engines" in the root package.json).
//
// Remove this script, and its call in vercel.json, once we're on Astro 5 with
// @astrojs/vercel 8+, which picks the runtime correctly by itself.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const functionsDir = new URL('../.vercel/output/functions/', import.meta.url);
const runtime = `nodejs${process.versions.node.split('.')[0]}.x`;

const entries = await readdir(functionsDir).catch(() => []);
const funcs = entries.filter((name) => name.endsWith('.func'));

if (funcs.length === 0) {
  console.error('fix-vercel-runtime: no functions found in .vercel/output/functions');
  process.exit(1);
}

for (const name of funcs) {
  const file = new URL(`${name}/.vc-config.json`, functionsDir);
  const config = JSON.parse(await readFile(file, 'utf8'));
  if (config.runtime === runtime || config.runtime === 'edge') continue;
  console.log(`fix-vercel-runtime: ${name} ${config.runtime} -> ${runtime}`);
  config.runtime = runtime;
  await writeFile(file, JSON.stringify(config, null, '\t'));
}
