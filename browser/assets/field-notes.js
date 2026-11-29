(() => {
  const form = document.getElementById('field-notes');
  if (!form) return;

  const session = document.getElementById('field-session');
  const fields = Array.from(form.querySelectorAll('[data-field]'));
  const status = document.getElementById('field-status');
  const sheet = document.getElementById('field-print-sheet');

  function readFields() {
    return fields.map((field, index) => ({
      label: field.labels[0].textContent,
      value: field.value.trim(),
      compact: index < 4
    }));
  }

  function preparePrint() {
    const entries = readFields().map(({ label, value, compact }) => {
      const entry = document.createElement('div');
      entry.className = compact ? 'field-print-entry field-print-short' : 'field-print-entry';
      const title = document.createElement('strong');
      title.textContent = label;
      const description = document.createElement('div');
      description.className = 'field-print-value';
      description.textContent = value;
      entry.append(title, description);
      return entry;
    });
    sheet.replaceChildren(...entries);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const code = session.value.trim();
    if (!code) {
      status.textContent = 'Masukkan kode sesi sebelum mengunduh.';
      session.focus();
      return;
    }
    const safeCode = code.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '');
    const content = readFields().map(({ label, value }) => label + '\n' + value).join('\n\n');
    const file = new Blob(['SIGRAK · Catatan riset lapangan\n\n' + content + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sigrak-catatan-' + (safeCode || 'sesi') + '.txt';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'File catatan sudah diminta untuk diunduh.';
  });

  document.getElementById('field-print').addEventListener('click', () => window.print());
  window.addEventListener('beforeprint', preparePrint);
  preparePrint();
  form.classList.add('field-notes-ready');
})();
