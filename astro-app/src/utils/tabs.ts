/**
 * Tabs behaviour for the browser: one tab stop, arrow keys, Home and End; the
 * focused tab is the selected one. Each `[role="tab"]` names its panel with
 * `aria-controls`. Elements with `data-tab-extra="<tab id>"` show and hide with
 * their tab. An opened panel gets a `tabs:open` event. Sets `data-ready` on the
 * root once the tabs work.
 */
export function initTabs(root: HTMLElement): void {
  if (root.dataset.ready !== undefined) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (tabs.length < 2) return;
  const extras = Array.from(root.querySelectorAll<HTMLElement>('[data-tab-extra]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function select(tab: HTMLButtonElement) {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !active;
      if (active) panel?.dispatchEvent(new CustomEvent('tabs:open'));
    });
    extras.forEach((extra) => {
      extra.hidden = extra.dataset.tabExtra !== tab.id;
    });
    tab.scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      // Leave browser shortcuts alone (Alt + Left is Back).
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const last = tabs.length - 1;
      const next = {
        ArrowRight: index === last ? 0 : index + 1,
        ArrowLeft: index === 0 ? last : index - 1,
        Home: 0,
        End: last,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus({ preventScroll: true });
      select(tabs[next]);
    });
  });

  root.dataset.ready = '';
}
