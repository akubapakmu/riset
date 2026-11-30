# SiTuntas
Administrasi sekolah dan hubungan antarmodul

Beranda menampilkan pendaftaran sekolah, contoh peran pengguna, demonstrasi pemindaian wajah, katalog fitur, hubungan antarmodul, panduan, video, harga, dan tanya jawab. Pendaftaran yang dijelaskan dimulai dengan nama sekolah dan kontak WhatsApp, dilanjutkan verifikasi dan masuk ke alamat sekolah. Cakupan modul mengikuti paket dan hak akses. [Beranda SiTuntas](https://situntas.id/) · [Pendaftaran](https://situntas.id/daftar-sekolah)

## Fondasi dan 17 modul

**Data Induk menjadi fondasi bersama, dengan 17 modul dalam daftar publik SiTuntas.** Telaah pada 29 November 2026 memakai deskripsi modul, petunjuk pemakaian, catatan rilis, dan tabel paket. Keterangan **yang perlu diuji** menunjukkan pertanyaan untuk kunjungan lapangan. Pengamatan ini menggunakan halaman publik penyedia. [Katalog modul](https://situntas.id/#fitur) · [Paket SiTuntas](https://situntas.id/harga) · [Catatan rilis](https://situntas.id/terbaru)

<div class="module-actions" id="situntas-module-actions" hidden><button type="button" id="situntas-open-modules">Buka semua modul</button><button type="button" id="situntas-close-modules">Tutup semua modul</button></div>

### Data Induk dan perpindahan semester

<figure class="research-figure"><a href="../../src/site/static/assets/situntas/fondasi-modul.webp"><img src="../../src/site/static/assets/situntas/fondasi-modul.webp" width="1568" height="952" alt="Profil sekolah, semester, GTK, mapel, rombel, dan murid menjadi dasar bagi kesiswaan, akademik, tata usaha, dan komunikasi." loading="lazy" decoding="async"></a><figcaption>Diagram fondasi yang diringkas dari dokumentasi SiTuntas. Pilih gambar untuk membuka ukuran penuh.</figcaption></figure>

| Tahap | Yang diisi atau diperiksa | Dampak ke pekerjaan selanjutnya |
|---|---|---|
| 1. Profil sekolah dan periode | Profil memberi dasar untuk kop dan pengaturan sekolah. Dalam SiTuntas, satu entri Tahun Ajaran mewakili satu semester dan satu periode ditandai aktif. | Periode aktif menjadi acuan untuk penempatan murid dan pemakaian data operasional. Pengaturan zona waktu profil juga dipakai dalam e-Jurnal. |
| 2. GTK, rombel, mapel | Admin atau operator mengisi guru dan tenaga kependidikan, tingkat dan wali kelas, lalu mata pelajaran dan penugasan. Rombel ditata untuk periode. | Pembagian peran menentukan siapa mengelola atau melihat catatan. Rombel, mapel, dan penugasan memasok jadwal, jurnal, serta rekap. |
| 3. Masukkan dan periksa data murid | Unduh templat, isi, jalankan pemeriksaan berkas, tinjau baris baru, pembaruan, duplikat, dan penolakan, lalu konfirmasi impor. Tempatkan murid aktif ke rombel. | Kesalahan ditangani sebelum data digunakan modul lain. Pemeriksaan yang dijelaskan penyedia mencakup templat yang keliru, identitas tidak lengkap, dan nomor murid yang ganda dalam berkas. |
| 4. Buat akun dan rawat riwayat | Operator membuat akun secara massal bila dibutuhkan. Gunakan alur penempatan, kenaikan, mutasi, atau kelulusan untuk memperbarui status murid. | Riwayat anggota rombel memberi konteks pada presensi dan rekap periode lama. Portal baru berguna setelah akun keluarga terhubung dengan murid. |

Satu peristiwa yang layak diuji ialah **murid pindah rombel setelah beberapa kali hadir dan memperoleh nilai**. Periksa daftar pada sesi berikutnya dan bandingkan arsip kelas lama. Minta operator menunjukkan pratinjau impor, tindakan yang membetulkan baris, dan siapa yang boleh mengesahkan perubahan. [Panduan Data Induk](https://situntas.id/data-induk-siswa) · [Prasyarat e-Jurnal](https://situntas.id/artikel/panduan-lengkap-e-jurnal-situntas)

### Kesiswaan dan orang tua · 7 modul

<figure class="research-figure"><a href="../../src/site/static/assets/situntas/alur-kehadiran.webp"><img src="../../src/site/static/assets/situntas/alur-kehadiran.webp" width="1568" height="810" alt="Presensi dicatat, status diperiksa, lalu dipakai untuk rekap, portal, atau WhatsApp. Presensi pelajaran juga memasok e-Jurnal." loading="lazy" decoding="async"></a><figcaption>Alur kehadiran dan kabar keluarga. Presensi gerbang dan presensi pelajaran melayani pekerjaan yang berbeda. <a href="https://situntas.id/absensi-wajah">Dokumentasi presensi</a> · <a href="https://situntas.id/aplikasi-hp">Gambar resmi aplikasi Android</a></figcaption></figure>

<details class="module-detail" id="modul-e-absensi" open><summary>01 · e-Absensi</summary>
<p><strong>Peran dan alur.</strong> Admin mengatur metode, titik, dan perangkat yang dipakai. Di gerbang tersedia pemindaian wajah, jalur manual, dan pilihan QR sesuai konfigurasi. Guru mencatat kehadiran sesi mapel dari daftar kelas. Sebagian alur mendukung zona lokasi. Operator atau wali kelas menindaklanjuti status kehadiran harian.</p>
<p><strong>Keluaran dan telaah.</strong> Kehadiran harian bisa dipakai pada rekap keluarga atau notifikasi. Kehadiran mapel dipakai di e-Jurnal. Pemindaian wajah perlu koneksi ke server menurut penyedia. Uji presensi manual saat koneksi putus, cara mengoreksi seorang murid yang tercatat dua kali, serta jalur sekolah bagi anak yang tidak memakai pemindaian wajah. <a href="https://situntas.id/absensi-wajah">Dokumentasi e-Absensi</a> · <a href="https://situntas.id/kebijakan-privasi">Kebijakan data SiTuntas</a></p>
</details>

<details class="module-detail" id="modul-e-poin"><summary>02 · e-Poin</summary>
<p><strong>Peran dan alur.</strong> Sekolah mengatur kategori dan ambang. Guru mencatat prestasi atau pelanggaran. Jika validasi diaktifkan, BK memeriksa sebelum entri berpengaruh pada saldo. Ambang dapat memicu draf surat yang diproses petugas.</p>
<p><strong>Keluaran dan telaah.</strong> Ada rekap dan riwayat pembinaan, termasuk status surat dari draf sampai tindakan. Penyedia menjelaskan keberatan ditangani melalui BK, dengan koreksi beralasan. Uji apakah wali kelas bisa memahami asal saldo dan menemukan catatan tindakan sesudah koreksi. <a href="https://situntas.id/e-poin">Panduan e-Poin</a></p>
</details>

<details class="module-detail" id="modul-e-7kaih"><summary>03 · e-7KAIH</summary>
<p><strong>Peran dan alur.</strong> Murid mencatat kebiasaan harian, orang tua memaraf melalui portal, dan wali kelas meninjau rekap. Untuk kelas tanpa perangkat, panduan menjelaskan kartu kertas dengan Rekap Kilat. Rekap dapat dikunci dan diajukan untuk pengesahan.</p>
<p><strong>Keluaran dan telaah.</strong> Rekap membedakan hari yang belum diisi, kondisi berhalangan, dan paraf. Dokumentasi menyebut hubungan otomatis dengan e-Poin dan e-Rapor belum tersedia. Uji kombinasi rumah berbagi HP dan kartu kertas. Catat bagaimana guru membedakan data kosong dari kebiasaan yang belum dilakukan. <a href="https://situntas.id/e-7kaih">Panduan e-7KAIH</a></p>
</details>

<details class="module-detail" id="modul-e-piket"><summary>04 · e-Piket</summary>
<p><strong>Peran dan alur.</strong> Pengelola menyusun pos, jam, dan petugas. Guru membuka Piket Saya, check-in, lalu menutup giliran dengan catatan singkat jika ada. Pengingat pagi mengikuti pengaturan WhatsApp.</p>
<p><strong>Keluaran dan telaah.</strong> Panduan menyebut label Serah terima pada catatan penutupan, dengan penerusan otomatis ke petugas berikutnya dan ekspor rekap pimpinan masih belum tersedia. Uji guru yang berhalangan mendadak. Periksa siapa menerima tugas pengganti dan bagaimana penerimaan dikonfirmasi. <a href="https://situntas.id/e-piket">Panduan e-Piket</a></p>
</details>

<details class="module-detail" id="modul-e-kesiswaan"><summary>05 · e-Kesiswaan</summary>
<p><strong>Peran dan alur.</strong> Pengelola menyiapkan ekskul, pembina, anggota, dan program. Pembina mencatat latihan serta kehadiran. Petugas yang memperoleh izin menyusun roster upacara. Panduan mencakup Kegiatan Siswa, Kerohanian, prestasi, organisasi, dan rekap.</p>
<p><strong>Keluaran dan telaah.</strong> Predikat ekskul dapat dipakai pada e-Rapor bila kolom tersedia. Panduan menyebut arsip kegiatan dan laporan pengelola. Uji satu lomba atau kegiatan rutin dari daftar peserta dan persiapan sampai rekap. Periksa apakah hasil keterampilan, kehadiran, prestasi dan izin keluarga memiliki tempat tersendiri. <a href="https://situntas.id/artikel/panduan-lengkap-e-kesiswaan-situntas">Panduan e-Kesiswaan dan gambar resmi</a></p>
</details>

<details class="module-detail" id="modul-e-voting"><summary>06 · e-Voting</summary>
<p><strong>Peran dan alur.</strong> Panitia menyiapkan pemilihan, pasangan calon, pemilih, dan jadwal. Pemilih yang berhak mengirim satu suara. Panitia dapat melihat pemakaian hak pilih dan menyiapkan tampilan hasil.</p>
<p><strong>Keluaran dan telaah.</strong> Alur yang didokumentasikan ialah pemilihan ketua OSIS, dengan rekap suara agregat. Catatan rilis menyebut tersedia sejak 24 September 2026 dan tabel paket menempatkannya di Lengkap dan Premium. Uji relevansinya bila SD atau MI punya kegiatan pemilihan yang sesuai kebutuhan. <a href="https://situntas.id/e-voting">Panduan e-Voting</a> · <a href="https://situntas.id/terbaru">Catatan rilis</a></p>
</details>

<details class="module-detail" id="modul-portal-orang-tua"><summary>07 · Portal Orang Tua</summary>
<p><strong>Peran dan alur.</strong> Operator menghubungkan akun keluarga dan murid. Orang tua membaca kehadiran harian, catatan poin atau rapor yang diterbitkan. Tindakan seperti izin sakit, paraf 7KAIH, dan pilihan ekskul mengikuti paket dan pengaturan sekolah. Wali kelas meninjau permohonan izin. Tagihan dan tabungan mengikuti aktivasi e-Keuangan.</p>
<p><strong>Keluaran dan telaah.</strong> Berdasarkan panduan modul, jadwal anak, presensi per mapel, berita sekolah, dan chat guru belum tampil di portal. Publikasi e-Humas memiliki kanal sendiri. Uji apakah keluarga mengerti status permintaan izin dan tahu cara mengoreksinya dari kanal yang tersedia. <a href="https://situntas.id/portal-orang-tua-siswa">Panduan Portal Orang Tua</a> · <a href="https://situntas.id/harga">Perbedaan akses paket</a></p>
</details>

### Akademik dan pembelajaran · 6 modul

<figure class="research-figure"><a href="../../src/site/static/assets/situntas/alur-jurnal.webp"><img src="../../src/site/static/assets/situntas/alur-jurnal.webp" width="1568" height="810" alt="Sesi e-Jadwal menjadi dasar e-Jurnal, yang membaca presensi mapel dan menghasilkan laporan. Nilai ulangan harian CBT ditinjau dan dipindah melalui ekspor untuk e-Rapor internal." loading="lazy" decoding="async"></a><figcaption>Contoh alur dari jadwal ke laporan KBM dan jalur perpindahan nilai ulangan harian. <a href="https://situntas.id/artikel/tutorial-laporan-kbm-paket-supervisi-situntas">Gambar resmi Laporan KBM dan Paket Supervisi</a></figcaption></figure>

<details class="module-detail" id="modul-e-jadwal" open><summary>08 · e-Jadwal</summary>
<p><strong>Peran dan alur.</strong> Bagian kurikulum menyusun jam KBM, kebutuhan jam, penugasan guru, dan aturan jadwal. Periksa kesiapan data, jalankan generator, selesaikan slot yang belum terisi atau konflik, lalu kunci bagian yang disepakati. Panduan membedakan pengisian slot sisa, pembuatan ulang, dan mode Optimal.</p>
<p><strong>Keluaran dan telaah.</strong> Jadwal dapat dicetak per kelas atau guru dan menjadi sumber sesi di e-Jurnal. Uji bentrok guru yang bertugas di dua kelas dan perubahan setelah jurnal sudah terisi. Catat pihak yang memeriksa perubahan dan hasil yang perlu diterbitkan ulang. <a href="https://situntas.id/jadwal-otomatis">Panduan e-Jadwal</a></p>
</details>

<details class="module-detail" id="modul-e-jurnal-kbm" open><summary>09 · e-Jurnal KBM</summary>
<p><strong>Peran dan alur.</strong> Sesi terbentuk dari jadwal. Guru membuka sesi, memilih atau menulis tujuan dan topik, menandai keterlaksanaan, serta melengkapi catatan. Kehadiran dibaca dari presensi mapel. Jurnal bergerak dari belum diisi ke draf, terisi, dan diparaf. Pimpinan meninjau atau memaraf sesuai izin.</p>
<p><strong>Keluaran dan telaah.</strong> Data yang sama dipakai pada agenda guru, Buku Jurnal Kelas, Laporan KBM, dan Paket Supervisi. Paket Supervisi merangkum jurnal. Panduan menyatakan catatan per murid dan observasi kelas berskor belum ada di e-Jurnal. Ukur isian yang berhasil dipakai ulang dan keputusan apa yang baru bisa diambil setelah guru memperlihatkan bukti belajar murid. <a href="https://situntas.id/e-jurnal">Dokumentasi e-Jurnal</a> · <a href="https://situntas.id/artikel/tutorial-laporan-kbm-paket-supervisi-situntas">Contoh laporan dan gambar resmi</a></p>
</details>

<details class="module-detail" id="modul-racik-ajar"><summary>10 · Racik Ajar</summary>
<p><strong>Peran dan alur.</strong> Guru memilih kelas dan mapel yang diampu, lalu memilih TP dari Master ATP di e-Jurnal atau menulis tujuan sendiri bila belum ada padanan. Guru mengisi enam tahap rancangan dan dapat memakai bantuan AI per tahap dengan pengaturan sekolah. Tujuan, langkah pembelajaran, dan asesmen diperiksa sebelum berkas Word berkop diunduh.</p>
<p><strong>Keluaran dan telaah.</strong> Hubungan data yang jelas dalam dokumentasi adalah daftar TP dari Master ATP. Saat guru ingin memasukkan dokumen ke e-Ajar, panduan e-Ajar menjelaskan bahwa berkas Word tidak masuk otomatis. Uji apakah bahan benar-benar siap digunakan guru setelah diunduh, termasuk langkah pertama, kebutuhan alat, dan cara mengecek pemahaman. <a href="https://situntas.id/racik-ajar">Panduan Racik Ajar</a> · <a href="https://situntas.id/e-ajar">Hubungan dengan e-Ajar</a></p>
</details>

<details class="module-detail" id="modul-e-ajar"><summary>11 · e-Ajar</summary>
<p><strong>Peran dan alur.</strong> Guru menyimpan berkas, tautan, atau paket interaktif. Bahan ditandai dengan mapel, tingkat, serta TP, lalu dibagikan ke rombel dan rentang tampil. Murid membuka bahan di portal siswa. Materi untuk publik diajukan ke moderator terlebih dahulu.</p>
<p><strong>Keluaran dan telaah.</strong> Untuk H5P, dokumentasi menjelaskan tampilan progres seperti yang mengerjakan, yang tuntas, dan rata-rata. Paket H5P dibuat dengan alat lain. Pustaka dapat menyimpan bahan berdasarkan TP. Ukur apakah data progres pada tugas tertentu cukup untuk keputusan tindak lanjut, serta bagaimana versi cetak atau observasi manual dicatat. <a href="https://situntas.id/e-ajar">Panduan e-Ajar dan H5P</a></p>
</details>

<details class="module-detail" id="modul-cbt"><summary>12 · CBT</summary>
<p><strong>Peran dan alur.</strong> Guru membuat bank dan paket soal, menyiapkan bobot, jadwal serta peserta. Soal bisa dimasukkan dari dokumen Word atau Google Docs menurut panduan. Murid masuk ke sesi dengan token; pilihan perangkat dan penguncian mengikuti pengaturan. Guru meninjau kasus uraian dan hasil objektif yang dinilai sistem.</p>
<p><strong>Keluaran dan telaah.</strong> Ada rekap, analisis butir, dan unduh Excel atau PDF. Panduan CBT menjelaskan tarikan dengan pratinjau untuk STS/SAS dan pemindahan dari rekap untuk ulangan harian. Uji lembar uraian yang belum dikoreksi, murid absen, dan nilai yang sudah terisi sebelum memindahkan. <a href="https://situntas.id/cbt">Dokumentasi dan ilustrasi bentuk soal</a> · <a href="https://situntas.id/artikel/panduan-lengkap-cbt-situntas">Panduan operasional CBT</a></p>
</details>

<details class="module-detail" id="modul-e-rapor-internal"><summary>13 · e-Rapor internal</summary>
<p><strong>Peran dan alur.</strong> Guru mengisi nilai sumatif, memilih TP untuk deskripsi, dan memeriksa data yang dibaca dari presensi dan ekskul. Wali kelas memverifikasi dan kepala sekolah mengesahkan. Pembukaan kembali setelah pengesahan meminta alasan.</p>
<p><strong>Keluaran dan telaah.</strong> SiTuntas menjelaskan PDF dan penyiapan berkas sebagai keluaran, serta menyebut uji rancangannya pada SMP Fase D. Sumber e-Rapor menegaskan nilai CBT tidak masuk otomatis dan tidak ada sambungan langsung ke aplikasi rapor resmi. Uji terpisah menu penarikan STS/SAS yang dijelaskan laman CBT, pemindahan ulangan harian, serta penerimaan berkas pada versi e-Rapor SD atau RDM yang dipakai sekolah. <a href="https://situntas.id/e-rapor">Dokumentasi e-Rapor</a> · <a href="https://situntas.id/cbt">Keterangan perpindahan nilai pada CBT</a></p>
</details>

### Tata usaha dan keuangan · 2 modul

<details class="module-detail" id="modul-e-tu"><summary>14 · e-TU</summary>
<p><strong>Peran dan alur.</strong> Petugas mencatat surat masuk, memberi nomor agenda, dan memilih klasifikasi. Pimpinan meneruskan disposisi. Penerima menindaklanjuti. Untuk surat keluar, TU memilih templat dan menarik identitas yang tersedia sebelum penomoran serta penerbitan.</p>
<p><strong>Keluaran dan telaah.</strong> Arsip dapat ditelusuri menurut klasifikasi, status dan nomor. QR membuka jalur verifikasi dokumen. Uji surat yang keliru sesudah nomor diberikan, siapa boleh mengoreksi, dan informasi yang terlihat melalui halaman verifikasi. <a href="https://situntas.id/aplikasi-surat-sekolah">Panduan e-TU</a></p>
</details>

<details class="module-detail" id="modul-e-keuangan"><summary>15 · e-Keuangan</summary>
<p><strong>Peran dan alur.</strong> Panduan membagi pekerjaan menjadi Kas Sekolah, Racik SPJ, Gaji dan Honor, Tagihan Siswa, serta Tabungan Siswa. Bendahara mencatat transaksi dan sumber dana. Pengeluaran di atas ambang yang diatur sekolah perlu persetujuan. Racik SPJ membaca ekspor Buku Kas Umum dari ARKAS untuk menyiapkan berkas pendukung.</p>
<p><strong>Keluaran dan telaah.</strong> Kelima bagian ditandai sudah dibuka pada halaman produk, dengan akses mengikuti pembukaan pada sekolah. Racik SPJ tidak mengirim balik ke ARKAS. Tagihan dan tabungan perlu diuji sebagai dua proses dengan pemilik dana, otorisasi, dan riwayat berbeda. Pada kasus kegiatan dibatalkan, telusuri siapa menyetujui pengembalian serta bagaimana status akhir diketahui keluarga. <a href="https://situntas.id/aplikasi-keuangan-sekolah">Status dan alur e-Keuangan</a></p>
</details>

### Komunikasi dan layanan publik · 2 modul

<details class="module-detail" id="modul-e-humas"><summary>16 · e-Humas</summary>
<p><strong>Peran dan alur.</strong> Pengelola menyiapkan website sekolah, berita, pengumuman, agenda, prestasi, dan dokumen. Penulis mengajukan draf. Pemegang izin meninjau, menjadwalkan atau menerbitkan. Modul juga mendokumentasikan buku tamu QR, mading, dan aspirasi bertiket.</p>
<p><strong>Keluaran dan telaah.</strong> Halaman publik menampilkan konten yang diterbitkan atau sudah mencapai jadwal tayang. Uji pemberitahuan kegiatan yang jadwalnya berubah, siapa boleh memperbarui versi terkini, dan apakah orang tua tahu tindakan yang perlu dilakukan. <a href="https://situntas.id/e-humas">Panduan e-Humas dan gambar templat resmi</a></p>
</details>

<details class="module-detail" id="modul-integrasi-whatsapp"><summary>17 · Notifikasi dan Integrasi WhatsApp</summary>
<p><strong>Peran dan alur.</strong> Admin menyiapkan gateway sesuai paket, memetakan pemicu dan penerima, lalu memilih jenis kabar, templat, serta waktu kirim. Pemicu yang didokumentasikan antara lain kehadiran dan pengingat piket. Petugas dapat memantau antrean dan riwayat.</p>
<p><strong>Keluaran dan telaah.</strong> Pengaturan awal banyak jenis pesan dalam keadaan mati menurut penyedia. Uji nomor yang berubah, pesan yang gagal, serta kasus status absen diperbaiki setelah notifikasi terjadwal. Bedakan status antre, dikirim, dan keluarga benar-benar menindaklanjuti. <a href="https://situntas.id/notifikasi-whatsapp-sekolah">Panduan WhatsApp</a> · <a href="https://situntas.id/harga">Ketentuan paket dan gateway</a></p>
</details>

## Alur antarmodul dan kanal bantuan

| Jalur | Cara data berpindah menurut dokumentasi | Pekerjaan yang tetap perlu dilakukan |
|---|---|---|
| e-Jadwal dan presensi mapel → e-Jurnal | Sesi muncul dari jadwal dan daftar hadir diambil dari presensi mapel. Satu jurnal menjadi sumber beberapa laporan. | Guru mengisi pelaksanaan, lalu pihak yang berwenang meninjau dan memaraf. [Panduan e-Jurnal](https://situntas.id/artikel/panduan-lengkap-e-jurnal-situntas) |
| Master ATP → Racik Ajar dan e-Rapor | Daftar tujuan tersedia untuk pemilihan dalam penyusunan perangkat dan deskripsi. | Guru memeriksa isi perangkat dan deskripsi. Berkas Word Racik Ajar perlu dibawa sendiri bila hendak dipakai sebagai bahan e-Ajar. [Racik Ajar](https://situntas.id/racik-ajar) · [e-Ajar](https://situntas.id/e-ajar) · [e-Rapor](https://situntas.id/e-rapor) |
| CBT → e-Rapor internal | Sumber CBT membedakan penarikan STS/SAS yang dimulai guru dari pemindahan nilai ulangan harian melalui rekap. Sumber e-Rapor menyatakan nilai tidak otomatis masuk. | Guru menyelesaikan koreksi, memeriksa pratinjau atau berkas, lalu mengonfirmasi hasil. Ketersediaan menu dan kecocokan keluaran untuk SD/MI perlu diuji pada versi yang dipakai sekolah. [CBT](https://situntas.id/cbt) · [e-Rapor](https://situntas.id/e-rapor) |
| Presensi, poin, 7KAIH, rapor dan keuangan → Portal Orang Tua | Portal membaca catatan yang dibuka sekolah. Integrasi WhatsApp memakai pemicu dan pengaturan pesan tersendiri. | Sekolah menentukan data yang dilihat keluarga. Wali kelas meninjau izin, dan petugas memeriksa pesan yang gagal. [Portal Orang Tua](https://situntas.id/portal-orang-tua-siswa) · [Integrasi WhatsApp](https://situntas.id/notifikasi-whatsapp-sekolah) |
| Ekspor BKU ARKAS → Racik SPJ | Rekap dari luar dipakai menyusun dokumen pendukung. | Bendahara tetap menyesuaikan berkas dan menyelesaikan pekerjaan pada aplikasi asal. [e-Keuangan](https://situntas.id/aplikasi-keuangan-sekolah) |

**Periksa status sebelum membandingkan paket.** Catatan rilis membedakan fitur yang sudah tersedia dari pembukaan bertahap. e-Voting memiliki halaman sendiri dan tercantum di Lengkap serta Premium. Paket Supervisi di e-Jurnal adalah keluaran laporan jurnal. Kemampuan di web, aplikasi Android, dan tiap paket perlu dibaca pada panduan yang bersangkutan. [Catatan rilis](https://situntas.id/terbaru) · [Paket](https://situntas.id/harga) · [Aplikasi Android](https://situntas.id/aplikasi-hp) · [Video panduan](https://situntas.id/video)

## Apa yang perlu diuji untuk SIGRAK

1. **Isian mana yang bisa cukup dilakukan sekali.** Ikuti satu pertemuan dari jadwal, presensi, dan jurnal sampai laporan pimpinan. Hitung isian ulang di setiap peran. Ketika data dikoreksi, cek keluaran mana yang ikut berubah dan siapa yang perlu diberi tahu. [Skenario rekap dan serah terima](../fieldwork/observasi-uji-tugas.md#tugas-3-rekap-koreksi-dan-serah-terima)
2. **Bukti yang benar-benar dipakai guru.** Bedakan kelengkapan jurnal dari bukti murid untuk satu TP. Minta guru memilih tindakan berdasarkan contoh hasil tim, bukti individual dengan bantuan, dan anak yang belum teramati. Coba IFP serta cara menggunakan kertas atau benda sederhana. [Rancangan bukti belajar game](../catalog/rancangan-bukti-belajar-game.md)
3. **Urutan penggunaan yang masuk akal untuk sekolah.** Coba satu pekerjaan yang selesai ujung ke ujung, seperti koreksi jurnal yang diterima pimpinan. Libatkan guru, operator, dan penerima. Lalu lihat apakah penghematan berlangsung ketika jaringan lemah atau sekolah masih memakai dokumen cetak. [Panduan riset lapangan](../fieldwork/15-panduan-riset-lapangan.md)

### Sumber ilustrasi

Tiga diagram di atas dibuat untuk panduan SIGRAK dari keterangan publik yang disitasi, dengan ikon Lucide v0.468.0. Gambar antarmuka yang diterbitkan SiTuntas dapat dilihat di halaman asalnya. [Lisensi ikon Lucide](../../src/site/static/assets/situntas/lisensi-lucide.txt) · [Ketentuan SiTuntas tentang tampilan dan merek](https://situntas.id/syarat-ketentuan)

- [Beranda guru dan presensi di Android](https://situntas.id/aplikasi-hp) memperlihatkan penempatan presensi dan jurnal pada pekerjaan harian guru.
- [Laporan KBM dan Paket Supervisi](https://situntas.id/artikel/tutorial-laporan-kbm-paket-supervisi-situntas) memperlihatkan pratinjau hasil yang diterima pimpinan.
- [Contoh bentuk soal CBT](https://situntas.id/cbt) dan [galeri templat e-Humas](https://situntas.id/e-humas) memperlihatkan keluaran di sisi siswa dan publik.
