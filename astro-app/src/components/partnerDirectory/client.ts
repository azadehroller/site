/** Filter, search, sort and paging of the Partner Directory, over the cards already in the page. */

type Sort = 'tier' | 'name' | '-name';

const SEARCH_PARAM = 'search';
const SORT_PARAM = 'sort';
const PAGE_PARAM = 'page';

function setUp(root: HTMLElement): void {
  const list = root.querySelector<HTMLElement>('[data-list]');
  const search = root.querySelector<HTMLInputElement>('input[data-search]');
  const sort = root.querySelector<HTMLSelectElement>('select[data-sort]');
  const pager = root.querySelector<HTMLElement>('[data-pager]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const clear = root.querySelector<HTMLElement>('[data-clear]');
  if (!list || !search || !sort || !pager || !status || !clear) return;

  const pageSize = Number(root.dataset.pageSize) || 30;
  const cards = [...list.children]
    .filter((card): card is HTMLElement => card instanceof HTMLElement)
    .map((element) => ({
      element,
      name: element.dataset.name ?? '',
      search: element.dataset.search ?? '',
      tokens: new Set((element.dataset.tokens ?? '').split(' ')),
    }));
  const filters = [...root.querySelectorAll<HTMLElement>('[data-filter]')].map((element) => ({
    element,
    param: element.dataset.filter ?? '',
    select: element.querySelector('select'),
    boxes: [...element.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')],
    value: element.querySelector<HTMLElement>('[data-filter-value]'),
    menu: element.querySelector('details'),
  }));
  let page = 1;

  const chosen = ({ select, boxes }: (typeof filters)[number]): string[] =>
    select ? [select.value].filter(Boolean) : boxes.filter((box) => box.checked).map((box) => box.value);

  const readAddress = () => {
    const params = new URLSearchParams(window.location.search);
    search.value = params.get(SEARCH_PARAM) ?? '';
    sort.value = params.get(SORT_PARAM) ?? 'tier';
    if (sort.selectedIndex === -1) sort.value = 'tier';
    page = Math.max(1, Math.trunc(Number(params.get(PAGE_PARAM))) || 1);
    filters.forEach(({ param, select, boxes }) => {
      const values = params.getAll(`f_${param}`).flatMap((value) => value.split(','));
      boxes.forEach((box) => { box.checked = values.includes(box.value); });
      if (select) {
        select.value = values[0] ?? '';
        if (select.selectedIndex === -1) select.value = '';
      }
    });
  };

  const writeAddress = () => {
    const url = new URL(window.location.href);
    const set = (name: string, value: string) => {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    };
    set(SEARCH_PARAM, search.value.trim());
    set(SORT_PARAM, sort.value === 'tier' ? '' : sort.value);
    set(PAGE_PARAM, page > 1 ? String(page) : '');
    filters.forEach((filter) => set(`f_${filter.param}`, chosen(filter).join(',')));
    // Keep the router's own state, or back/forward breaks.
    window.history.replaceState(window.history.state, '', url);
  };

  const render = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const choices = filters.map((filter) => ({ param: filter.param, values: chosen(filter) })).filter(({ values }) => values.length > 0);

    // Any option within a filter, every filter together, every search word.
    const found = cards.filter((card) =>
      words.every((word) => card.search.includes(word))
      && choices.every(({ param, values }) => values.some((value) => card.tokens.has(`${param}:${value}`))));

    const order = sort.value as Sort;
    if (order !== 'tier') {
      const direction = order === 'name' ? 1 : -1;
      found.sort((a, b) => direction * a.name.localeCompare(b.name, 'en'));
    }

    const pages = Math.max(1, Math.ceil(found.length / pageSize));
    page = Math.min(page, pages);
    const shown = new Set(found.slice((page - 1) * pageSize, page * pageSize));
    const ordered = new Set([...found, ...cards]);
    list.append(...[...ordered].map((card) => {
      card.element.classList.remove('is-next-page');
      card.element.hidden = !shown.has(card);
      return card.element;
    }));

    filters.forEach((filter) => {
      if (!filter.value) return;
      const titles = filter.boxes.filter((box) => box.checked).map((box) => box.parentElement?.textContent?.trim() ?? '');
      filter.value.textContent = titles.join(', ') || (filter.value.dataset.empty ?? '');
    });

    const count = `${found.length} result${found.length === 1 ? '' : 's'}`;
    status.textContent = found.length === 0 ? 'No partners match your search and filters.' : `${count} - Page ${page} of ${pages}`;
    pager.hidden = pages === 1;
    pager.querySelectorAll<HTMLElement>('[data-step]').forEach((button) => {
      const target = page + Number(button.dataset.step);
      // aria-disabled, not disabled: the button keeps focus on the last page.
      button.setAttribute('aria-disabled', String(target < 1 || target > pages));
    });
    clear.hidden = words.length === 0 && choices.length === 0;
  };

  const update = () => {
    page = 1;
    render();
    writeAddress();
  };

  search.addEventListener('input', update);
  root.addEventListener('change', (event) => {
    if (event.target !== search) update();
  });

  pager.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-step]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    page += Number(button.dataset.step);
    render();
    writeAddress();
    list.focus({ preventScroll: true });
    list.scrollIntoView();
  });

  clear.addEventListener('click', () => {
    search.value = '';
    filters.forEach(({ select, boxes }) => {
      boxes.forEach((box) => { box.checked = false; });
      if (select) select.value = '';
    });
    update();
    search.focus();
  });

  // Option menus close on Escape and when focus or a click leaves them.
  filters.forEach(({ menu, element }) => {
    if (!menu) return;
    element.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    });
    element.addEventListener('focusout', (event) => {
      if (event.relatedTarget instanceof Node && !element.contains(event.relatedTarget)) menu.open = false;
    });
  });
  root.closest('section')?.addEventListener('click', (event) => {
    filters.forEach(({ menu, element }) => {
      if (menu?.open && event.target instanceof Node && !element.contains(event.target)) menu.open = false;
    });
  });

  readAddress();
  render();
}

export function initPartnerDirectories(): void {
  document.querySelectorAll<HTMLElement>('[data-partner-directory]').forEach((root) => {
    if (root.dataset.ready) return;
    root.dataset.ready = 'true';
    setUp(root);
  });
}
