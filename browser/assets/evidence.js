(() => {
  const demo = document.getElementById('evidence-demo');
  if (!demo) return;

  const scenarios = {
    team: {
      record: 'Sesi S-01 · Tim T-02 · 5 jawaban benar dari 6 ronde.',
      assessment: 'Ringkasan latihan tim tersimpan pada sesi. Belum ada bukti individual dari ronde ini.',
      action: 'Bahas satu strategi tim, lalu berikan cek singkat perorangan.'
    },
    assisted: {
      record: 'Sesi S-01 · Murid M-07 · guru mengingatkan untuk menghitung benda yang tersisa.',
      assessment: 'Bukti B-01 untuk TP-MAT-A-07 · Dengan bantuan. Guru meninjau hasil sebelum masuk riwayat.',
      action: 'Ulangi perbedaan antara yang diambil dan yang tersisa, lalu siapkan cek mandiri.'
    },
    independent: {
      record: 'Sesi S-02 · Murid M-07 · menunjukkan model, sisa, dan operasi secara mandiri pada soal baru.',
      assessment: 'Bukti B-02 · Mandiri pada satu kesempatan. Bukti B-01 dengan bantuan masih terlihat.',
      action: 'Berikan cek mandiri kedua yang sebanding pada hari berbeda untuk melihat konsistensi.'
    },
    missing: {
      record: 'Sesi S-01 · Murid M-11 · belum mendapat giliran untuk cek individu.',
      assessment: 'Belum teramati. Catat cakupan sesi tanpa mengisi nilai atau tingkat rubrik.',
      action: 'Sertakan M-11 pada cek susulan dan tinjau hasil setelah bukti tersedia.'
    }
  };

  const sample = demo.querySelector('select');
  const record = demo.querySelector('#evidence-record');
  const assessment = demo.querySelector('#evidence-assessment');
  const action = demo.querySelector('#evidence-action');

  function showScenario() {
    const result = scenarios[sample.value];
    record.textContent = result.record;
    assessment.textContent = result.assessment;
    action.textContent = result.action;
  }

  sample.addEventListener('change', showScenario);
  showScenario();
  demo.hidden = false;
})();
