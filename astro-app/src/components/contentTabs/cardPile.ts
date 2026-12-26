/**
 * The animated values cards, ported from the HubSpot "Tabs" module (stacked
 * images). The cards spring into rows when their tab opens. A click gathers
 * them into a pile whose top card can be dragged to the back; a click anywhere
 * else spreads them out again. The motion itself is CSS, in ContentTabsBlock.
 */
const GAP = 4;
const SPREAD_SCALE = 0.75;
const MAX_HEIGHT = 400;
const GATHER_DELAY = 150;
/** The gather motion takes 800ms; the cards can be dragged just after it. */
const GATHER_TIME = 850;
/** How far a card must be dragged to go to the back of the pile, in pixels. */
const DRAG_DISTANCE = 100;
const ROWS: Record<number, number[]> = {
  3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [3, 3, 3], 10: [4, 3, 3], 11: [4, 4, 3], 12: [4, 4, 4],
};

type State = 'spread' | 'gathering' | 'pile';

const clamp = (value: number) => Math.max(-DRAG_DISTANCE, Math.min(DRAG_DISTANCE, value));

function rowsFor(count: number): number[] {
  if (ROWS[count]) return ROWS[count];
  const columns = Math.ceil(Math.sqrt(count * 1.3));
  return Array.from({ length: Math.ceil(count / columns) }, (_, row) => Math.min(columns, count - row * columns));
}

export function initCardPile(pile: HTMLElement): void {
  if (pile.dataset.pile) return;
  const cards = Array.from(pile.querySelectorAll<HTMLElement>('[data-card]'));
  if (cards.length < 2) return;

  const turns = cards.map(() => (Math.random() - 0.5) * 10);
  /** Bottom of the pile first. */
  let order = [...cards];
  let width = 0;
  let timer: number | undefined;
  let drag: { card: HTMLElement; x: number; y: number; dx: number; dy: number } | null = null;

  const setState = (state: State) => { pile.dataset.pile = state; };
  const largest = () => ({
    width: Math.max(...cards.map((card) => card.offsetWidth)),
    height: Math.max(...cards.map((card) => card.offsetHeight)),
  });

  function layoutSpread() {
    const card = largest();
    if (!pile.clientWidth || !card.width) return; // In a closed tab.
    const rows = rowsFor(cards.length);
    const columns = Math.max(...rows);
    const padding = window.innerWidth < 768 ? 0 : 24;
    const scale = Math.min((pile.clientWidth - 2 * padding - (columns - 1) * GAP) / (columns * card.width), SPREAD_SCALE);
    const cellWidth = card.width * scale;
    const cellHeight = card.height * scale;
    const gridHeight = rows.length * cellHeight + (rows.length - 1) * GAP;
    const needed = gridHeight + 2 * padding;
    if (needed > pile.clientHeight) pile.style.minHeight = `${Math.min(needed, MAX_HEIGHT)}px`;
    const top = (pile.clientHeight - gridHeight) / 2;

    let index = 0;
    rows.forEach((count, row) => {
      const left = (pile.clientWidth - (count * cellWidth + (count - 1) * GAP)) / 2;
      for (let column = 0; column < count; column += 1, index += 1) {
        const item = cards[index];
        const x = left + column * (cellWidth + GAP) + (cellWidth - item.offsetWidth) / 2;
        const y = top + row * (cellHeight + GAP) + (cellHeight - item.offsetHeight) / 2;
        item.style.zIndex = String(index + 1);
        item.style.transform = `translate(${x}px, ${y}px) rotateZ(${turns[index]}deg) scale(${scale})`;
      }
    });
  }

  function place(card: HTMLElement, dx = 0, dy = 0) {
    const size = largest();
    const under = order.length - 1 - order.indexOf(card);
    const top = Math.min(pile.clientWidth / 2 / size.width, pile.clientHeight / 2 / size.height, 1.2);
    const x = (pile.clientWidth - card.offsetWidth) / 2 + dx;
    const y = (pile.clientHeight - card.offsetHeight) / 2 + dy;
    const tilt = dx || dy ? `rotateX(${-0.6 * clamp(dy)}deg) rotateY(${0.6 * clamp(dx)}deg) ` : '';
    card.style.zIndex = String(order.length - under);
    card.style.transform = `translate(${x}px, ${y}px) ${tilt}rotateZ(${under * 4}deg) scale(${top - under * 0.02})`;
  }

  function layoutPile() {
    if (pile.clientWidth) order.forEach((card) => place(card));
  }

  function spread() {
    window.clearTimeout(timer);
    timer = undefined;
    document.removeEventListener('click', onOutsideClick);
    drag?.card.removeAttribute('data-dragging');
    drag = null;
    order = [...cards];
    width = pile.clientWidth;
    setState('spread');
    layoutSpread();
  }

  function onOutsideClick(event: MouseEvent) {
    const card = event.target instanceof Element ? event.target.closest('[data-card]') : null;
    if (!card || !pile.contains(card)) spread();
  }

  function gather() {
    setState('gathering');
    layoutPile();
    timer = window.setTimeout(() => {
      setState('pile');
      document.addEventListener('click', onOutsideClick);
    }, GATHER_TIME);
  }

  pile.addEventListener('click', () => {
    if (pile.dataset.pile === 'spread' && timer === undefined) timer = window.setTimeout(gather, GATHER_DELAY);
  });

  function endDrag(event: PointerEvent) {
    if (!drag) return;
    const { card, dx, dy } = drag;
    drag = null;
    card.removeAttribute('data-dragging');
    if (event.type === 'pointerup' && Math.max(Math.abs(dx), Math.abs(dy)) > DRAG_DISTANCE) {
      order = [card, ...order.filter((item) => item !== card)];
    }
    layoutPile();
  }

  cards.forEach((card) => {
    card.addEventListener('pointerdown', (event) => {
      if (pile.dataset.pile !== 'pile' || drag || event.button !== 0) return;
      drag = { card, x: event.clientX, y: event.clientY, dx: 0, dy: 0 };
      card.dataset.dragging = '';
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener('pointermove', (event) => {
      if (drag?.card !== card) return;
      drag.dx = event.clientX - drag.x;
      drag.dy = event.clientY - drag.y;
      place(card, drag.dx, drag.dy);
    });
    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);
  });

  pile.closest('[role="tabpanel"]')?.addEventListener('tabs:open', spread);

  // First layout, and again when the window changes size.
  let resizeTimer: number | undefined;
  new ResizeObserver(() => {
    if (!pile.clientWidth || pile.clientWidth === width) return;
    width = pile.clientWidth;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => (pile.dataset.pile === 'spread' ? layoutSpread() : layoutPile()), 150);
  }).observe(pile);

  spread();
}
