(() => {
  const area = document.getElementById('case-demo');
  if (!area) return;
  const cases = [
    ['Bacaan dari perpustakaan', 'Wali kelas · literasi', 'Anak dapat menceritakan kembali alasan tokoh mengambil keputusan.', [
      ['Buku tersedia', 'Pinjam satu eksemplar. Tunjukkan gambar pembuka dan minta dua anak memprediksi kelanjutan cerita.', 'Catat satu alasan anak dan buku yang ia ingin baca lagi.'],
      ['Buku sedang dipinjam', 'Gunakan cerita lisan yang sudah dikenal atau pilih buku lain dengan tema serupa. Ajukan pertanyaan yang sama.', 'Tandai judul yang belum tersedia dan bukti pemahaman dari cerita pengganti.']]],
    ['Engklek dan numerasi', 'Guru kelas · permainan lokal', 'Anak dapat menyusun dua pola petak dengan jumlah yang sama dan menjelaskan cara menghitungnya.', [
      ['Halaman bisa dipakai', 'Gambar petak dengan kapur. Anak bergiliran menjadi pemain, penghitung, atau pencerita aturan setempat.', 'Simpan dua contoh cara menghitung dan satu pertanyaan tindak lanjut.'],
      ['Hujan atau ruang terbatas', 'Susun petak dari potongan kertas di atas meja. Anak dapat menunjuk atau menggeser penanda untuk menjelaskan pola.', 'Cek apakah penjelasan tetap benar pada susunan baru.']]],
    ['Pembinaan atletik / POPDA', 'Guru PJOK · pembina', 'Anak berkesempatan mencoba dan pembina dapat menyiapkan keikutsertaan sesuai juknis edisi terkait.', [
      ['Juknis dan perizinan lengkap', 'Periksa kategori pada undangan, tunjuk pendamping, siapkan catatan latihan dan guru penerima kelas.', 'Catat satu perkembangan gerak dan siapa yang menerima tanggung jawab kelas.'],
      ['Izin keikutsertaan tertunda', 'Tandai calon peserta menunggu konfirmasi. Hubungi keluarga melalui jalur sekolah dan lanjutkan latihan kelas yang sesuai.', 'Bedakan status latihan, izin keluarga dan konfirmasi panitia.']]],
    ['Persiapan MAPSI', 'Guru PAI · pembina seni', 'Pembina dapat menyiapkan satu penampilan berdasarkan rubrik cabang pada edisi yang diikuti.', [
      ['Jadwal sudah disahkan', 'Pilih cabang dari undangan, periksa perlengkapan dan lakukan simulasi singkat menggunakan rubrik panitia.', 'Simpan satu umpan balik dan jadwal latihan berikutnya.'],
      ['Jadwal bertabrakan', 'Tunjukkan kedua jadwal, tanyakan pilihan peserta dan keluarga, lalu minta koordinator memeriksa opsi dari panitia.', 'Catat keputusan dan ubah jadwal pendamping serta kelas yang terdampak.']]],
    ['Usulan guru dan ilustrator', 'Guru penulis · penelaah', 'Bahan lokal bisa disalin, diperbaiki dan digunakan dengan sumber serta riwayat yang jelas.', [
      ['Sumber dan izin lengkap', 'Penelaah membandingkan versi, guru mencoba di satu kelas, ilustrator memeriksa kredit dan hasil cetak.', 'Terbitkan versi dengan catatan perubahan dan hasil uji anonim.'],
      ['Izin ilustrasi belum jelas', 'Tahan penerbitan gambar. Minta konfirmasi pemilik atau pilih pengganti dengan izin yang dapat diperiksa.', 'Pertahankan riwayat usulan dan periksa kembali sebelum menerbitkan.']]]
  ];
  area.innerHTML = '<fieldset><legend>Simulasi kegiatan</legend><label>Kegiatan <select id="activity"></select></label><label>Kondisi <select id="condition"></select></label></fieldset><div class="case-sheet" aria-live="polite"><small id="role"></small><h3 id="objective"></h3><dl><dt>Langkah berikutnya</dt><dd id="action"></dd><dt>Bukti yang disimpan</dt><dd id="evidence"></dd></dl></div>';
  const get = id => document.getElementById(id);
  const activity = get('activity'), condition = get('condition');
  cases.forEach((item, i) => activity.add(new Option(item[0], i)));
  function render() {
    const item = cases[activity.selectedIndex];
    const option = item[3][condition.selectedIndex];
    get('role').textContent = item[1];
    get('objective').textContent = item[2];
    get('action').textContent = option[1];
    get('evidence').textContent = option[2];
  }
  function changeCase() {
    condition.replaceChildren();
    cases[activity.selectedIndex][3].forEach((row, i) => condition.add(new Option(row[0], i)));
    render();
  }
  activity.addEventListener('change', changeCase);
  condition.addEventListener('change', render);
  changeCase();
})();
