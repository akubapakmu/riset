(() => {
  const filters = document.getElementById('filter-katalog');
  const catalog = filters.nextElementSibling;
  catalog.classList.add('catalog-table');
  filters.className = 'filters';
  filters.innerHTML = `
    <label>Cari permainan <input type="search" placeholder="Misalnya, pecahan"></label>
    <details class="catalog-options" open>
    <summary>Pilihan penyaringan</summary>
    <div>
    <label>Jenjang <select id="game-grade">
      <option value="">Semua jenjang</option>
      <option value="paud">PAUD/TK</option>
      <option value="sd12">Kelas 1–2</option>
      <option value="sd34">Kelas 3–4</option>
      <option value="sd56">Kelas 5–6</option>
      <option value="smp">SMP</option>
      <option value="sma">SMA/SMK</option>
    </select></label>
    <label>Materi <select id="game-subject"><option value="">Semua materi</option></select></label>
    <label>Mode main <select id="game-mode"><option value="">Semua mode</option></select></label>
    <label>Sumber <select id="game-source"><option value="">Semua sumber</option></select></label>
    <label>Alat <select id="game-tools">
      <option value="">Semua pilihan</option>
      <option value="board">Ada versi tanpa layar di analisis</option>
    </select></label>
    </div>
    </details>
    <button type="button">Atur ulang</button>
    <span role="status"></span>`;

  const search = filters.querySelector('input');
  const grade = filters.querySelector('#game-grade');
  const subject = filters.querySelector('#game-subject');
  const mode = filters.querySelector('#game-mode');
  const source = filters.querySelector('#game-source');
  const tools = filters.querySelector('#game-tools');
  const status = filters.querySelector('[role="status"]');
  const originalHost = 'game.digitaleducation.id';
  const normalize = value => value.toLocaleLowerCase('id').replace(/[‐‑–—-]/g, ' ');
  const games = Array.from(catalog.querySelectorAll('tbody tr'), row => ({
    row,
    text: normalize(Array.from(row.cells, cell => cell.textContent).join(' ')),
    grades: row.querySelector('[data-jenjang]').dataset.jenjang.split(' '),
    subjects: row.cells[1].textContent.split(/[,/]/).map(value => value.trim()).filter(Boolean),
    mode: row.cells[3].textContent.trim(),
    source: row.dataset.sumber === originalHost
      ? filters.dataset.sumber
      : row.dataset.sumber,
    withoutScreen: Boolean(row.querySelector('[data-tanpa-layar]'))
  }));

  function addOptions(select, values) {
    const unique = [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b, 'id'));
    for (const value of unique) select.add(new Option(value, value));
  }

  addOptions(subject, games.flatMap(game => game.subjects));
  addOptions(mode, games.map(game => game.mode));
  addOptions(source, games.map(game => game.source));

  function applyFilters() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const game of games) {
      const matches = (!grade.value || game.grades.includes(grade.value))
        && (!subject.value || game.subjects.includes(subject.value))
        && (!mode.value || game.mode === mode.value)
        && (!source.value || game.source === source.value)
        && (!tools.value || game.withoutScreen)
        && words.every(word => game.text.includes(word));
      game.row.hidden = !matches;
      if (matches) visible++;
    }
    catalog.hidden = visible === 0;
    status.textContent = visible ? `${visible} dari ${games.length} permainan` : 'Tidak ada permainan yang cocok.';
  }

  function reset() {
    search.value = '';
    for (const select of filters.querySelectorAll('select')) select.value = '';
    applyFilters();
  }

  function showLinkedGame() {
    const target = games.find(game => '#' + game.row.id === location.hash);
    if (!target) return;
    if (target.row.hidden) reset();
    target.row.scrollIntoView({block: 'center'});
  }

  search.addEventListener('input', applyFilters);
  filters.addEventListener('change', applyFilters);
  filters.querySelector('button').addEventListener('click', reset);
  window.addEventListener('hashchange', showLinkedGame);
  if (matchMedia('(max-width: 800px)').matches) filters.querySelector('details').open = false;
  applyFilters();
  filters.hidden = false;
  if (location.hash) showLinkedGame();
})();

