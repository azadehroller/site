/** Previous and next buttons for a sideways scrolling row of cards. */
export function initCardSlider(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-agenda-track]');
  const nav = root.querySelector<HTMLElement>('[data-agenda-nav]');
  const previous = root.querySelector<HTMLButtonElement>('[data-agenda-previous]');
  const next = root.querySelector<HTMLButtonElement>('[data-agenda-next]');
  if (!track || !nav || !previous || !next) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.toggleAttribute('data-fits', max <= 2);
    // aria-disabled, not disabled: keyboard focus stays on the button.
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    // At the end once the last card is in full view, even if some end padding is left to scroll.
    const last = track.lastElementChild;
    const lastInView = !!last && last.getBoundingClientRect().right <= track.getBoundingClientRect().right;
    next.setAttribute('aria-disabled', String(lastInView || track.scrollLeft >= max - 2));
  };

  const move = (direction: 1 | -1) => {
    const [first, second] = Array.from(track.children) as HTMLElement[];
    if (!first) return;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    track.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  previous.addEventListener('click', () => previous.getAttribute('aria-disabled') !== 'true' && move(-1));
  next.addEventListener('click', () => next.getAttribute('aria-disabled') !== 'true' && move(1));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}
