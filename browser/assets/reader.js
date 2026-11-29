(() => {
  const input = document.getElementById('search');
  const panel = document.getElementById('results');
  const output = document.getElementById('matches');
  const count = document.getElementById('count');
  const contents = document.getElementById('chapters');
  if (window.matchMedia('(max-width:800px)').matches) contents.open = false;

  const normalize = value => value.toLocaleLowerCase('id').replace(/[‐‑–—-]/g, ' ');
  const sections = (window.SIGRAK_SEARCH || []).map(entry => ({
    ...entry, searchText: normalize(entry.chapter + ' ' + entry.title + ' ' + entry.body)
  }));
  function search() {
    const words = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    output.replaceChildren();
    panel.hidden = words.length === 0;
    if (panel.hidden) return;
    const hits = sections.filter(section => words.every(word => section.searchText.includes(word)));
    count.textContent = hits.length ? hits.length + ' bagian ditemukan.' : 'Tidak ada bagian yang cocok. Coba kata lain.';
    for (const hit of hits) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const note = document.createElement('small');
      link.href = hit.href;
      link.textContent = hit.title;
      note.textContent = hit.chapter;
      link.addEventListener('click', () => { input.value = ''; search(); });
      item.append(link, note);
      output.append(item);
    }
  }
  input.addEventListener('input', search);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { input.value = ''; search(); }
    if (event.key === 'Enter') output.querySelector('a')?.click();
  });
  document.getElementById('close-search').addEventListener('click', () => {
    input.value = ''; search(); input.focus();
  });
  document.getElementById('print').addEventListener('click', () => window.print());
})();
