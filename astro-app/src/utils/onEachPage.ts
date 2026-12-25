/**
 * Run `setup` once for every matching element, also after a client-side page
 * change (ClientRouter runs a bundled script only on the first page load).
 * `signal` aborts when the page is swapped out: pass it to listeners on
 * `document` and `window`.
 */
export function onEachPage<T extends HTMLElement>(selector: string, setup: (element: T, signal: AbortSignal) => void) {
  const done = new WeakSet<T>();
  let leaving = new AbortController();

  const run = () => {
    document.querySelectorAll<T>(selector).forEach((element) => {
      if (done.has(element)) return;
      done.add(element);
      setup(element, leaving.signal);
    });
  };

  run();
  document.addEventListener('astro:page-load', run);
  document.addEventListener('astro:before-swap', () => {
    leaving.abort();
    leaving = new AbortController();
  });
}
