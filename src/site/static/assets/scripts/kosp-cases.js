(() => {
  const filters = document.getElementById('filter-kosp');
  if (!filters) return;

  const search = filters.querySelector('input');
  const choices = [...filters.querySelectorAll('select')];
  const cases = [...document.querySelectorAll('.curriculum-case')];
  const status = filters.querySelector('[role="status"]');
  const normalize = text => text.toLocaleLowerCase('id').replace(/[‐‑–—-]/g, ' ');
  const indexedCases = cases.map(card => ({ card, text: normalize(card.textContent) }));

  for (const select of choices) {
    const values = [...new Set(cases.map(card => card.dataset[select.name]))];
    values.sort((a, b) => a.localeCompare(b, 'id'));
    for (const value of values) select.add(new Option(value, value));
  }

  function update() {
    const query = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { card, text } of indexedCases) {
      const matches = choices.every(select => !select.value || card.dataset[select.name] === select.value)
        && query.every(word => text.includes(word));
      card.hidden = !matches;
      if (matches) count++;
    }
    status.textContent = count ? `${count} dari ${cases.length} contoh` : 'Tidak ada contoh yang cocok.';
  }

  function openLinkedCase() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card?.classList.contains('curriculum-case')) return;
    if (card.hidden) {
      filters.reset();
      update();
    }
    card.open = true;
    card.scrollIntoView({ block: 'start' });
  }

  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('input', update);
  filters.addEventListener('change', update);
  filters.addEventListener('reset', () => queueMicrotask(update));
  window.addEventListener('hashchange', openLinkedCase);
  update();
  filters.hidden = false;
  openLinkedCase();
})();
