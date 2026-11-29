(() => {
  const filters = document.getElementById('filter-profil-game');
  const search = filters.querySelector('input[type="search"]');
  const grade = filters.querySelector('#profil-jenjang');
  const subject = filters.querySelector('#profil-mapel');
  const category = filters.querySelector('#profil-jenis');
  const curriculum = filters.querySelector('input[type="checkbox"]');
  const status = filters.querySelector('[role="status"]');
  const normalize = value => value.toLocaleLowerCase('id').replace(/[‐‑–—-]/g, ' ');
  const profiles = Array.from(document.querySelectorAll('.game-profile'), card => ({
    card,
    text: normalize(card.textContent),
    grades: card.dataset.jenjang.split(' '),
    subjects: card.dataset.mapel.split(',').map(item => item.trim()),
    category: card.dataset.jenis,
    curriculum: card.dataset.kurikulum === 'ya',
  }));

  function fillOptions(select, values) {
    for (const value of [...new Set(values)].sort((a, b) => a.localeCompare(b, 'id'))) {
      select.add(new Option(value, value));
    }
  }

  function applyFilters() {
    const keywords = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const profile of profiles) {
      const match = (!grade.value || profile.grades.includes(grade.value))
        && (!subject.value || profile.subjects.includes(subject.value))
        && (!category.value || profile.category === category.value)
        && (!curriculum.checked || profile.curriculum)
        && keywords.every(word => profile.text.includes(word));
      profile.card.hidden = !match;
      if (match) visible++;
    }
    status.textContent = visible ? `${visible} dari ${profiles.length} profil` : 'Tidak ada permainan yang cocok.';
  }

  function resetFilters() {
    search.value = '';
    for (const select of [grade, subject, category]) select.value = '';
    curriculum.checked = false;
    applyFilters();
  }

  function openLinkedProfile() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches('.game-profile')) return;
    if (target.hidden) resetFilters();
    target.open = true;
    target.scrollIntoView({ block: 'start' });
  }

  fillOptions(subject, profiles.flatMap(profile => profile.subjects));
  fillOptions(category, profiles.map(profile => profile.category));
  search.addEventListener('input', applyFilters);
  filters.addEventListener('change', applyFilters);
  filters.querySelector('button').addEventListener('click', resetFilters);
  window.addEventListener('hashchange', openLinkedProfile);
  filters.hidden = false;
  applyFilters();
  openLinkedProfile();
})();
