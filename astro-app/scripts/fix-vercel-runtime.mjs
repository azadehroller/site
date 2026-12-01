// Temporary fix: the Vercel adapter has a hard-coded list of Node versions and
// falls back to an older runtime for any version it doesn't know. 7.x fell back
// to "nodejs18.x" (which Vercel rejects as retired); 8.x (Astro 5) knows 18-22
// and falls back to "nodejs22.x" when the build runs on Node 24. This rewrites
// the runtime to match the Node version the build ran on (set by "engines" in
// the root package.json). It does nothing when the adapter already matches.
//
// Remove this script, and its call in vercel.json, once the adapter writes
// "nodejs24.x" by itself (check the build log line it prints).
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
