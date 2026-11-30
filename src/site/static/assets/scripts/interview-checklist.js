(() => {
  const table = document.getElementById('interview-checklist');
  const status = document.getElementById('interview-checklist-status');
  const reset = document.getElementById('interview-checklist-reset');
  const storageKey = 'sigrak.interview-checklist.v1';
  const stages = [
    ['kejadian', 'Kejadian'],
    ['bukti', 'Bukti'],
    ['konfirmasi', 'Konfirmasi'],
  ];
  let savedChecks = new Set();
  let canSave = true;

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (Array.isArray(stored)) savedChecks = new Set(stored);
  } catch {
    canSave = false;
  }

  const column = document.createElement('th');
  column.scope = 'col';
  column.textContent = 'Centang hasil sesi';
  table.tHead.rows[0].append(column);

  const checks = Array.from(table.tBodies[0].rows, row => {
    const role = row.querySelector('th a');
    const group = document.createElement('div');
    group.className = 'interview-checks';
    row.insertCell().append(group);
    return stages.map(([key, text]) => {
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = `${role.hash.slice(1)}:${key}`;
      input.checked = savedChecks.has(input.value);
      input.setAttribute('aria-label', `${text} — ${role.textContent}`);
      const label = document.createElement('label');
      const caption = document.createElement('span');
      caption.textContent = text;
      label.append(input, caption);
      group.append(label);
      return input;
    });
  }).flat();

  function update(save = false) {
    const selected = checks.filter(input => input.checked);
    if (save) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(selected.map(input => input.value)));
        canSave = true;
      } catch {
        canSave = false;
      }
    }
    status.textContent = `${selected.length} dari ${checks.length} dicentang · ${
      canSave ? 'Tersimpan di browser ini' : 'Berlaku selama halaman terbuka'}`;
    reset.disabled = selected.length === 0;
  }

  table.addEventListener('change', () => update(true));
  reset.addEventListener('click', () => {
    checks.forEach(input => { input.checked = false; });
    update(true);
    checks[0].focus();
  });
  update();
  status.parentElement.hidden = false;
})();
