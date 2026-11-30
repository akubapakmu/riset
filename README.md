# Riset SIGRAK

Panduan interaktif untuk menelaah kebutuhan guru, kepala sekolah, dan pengawas SD/MI di Indonesia. Panduan mencakup riset pasar, rancangan alur SIGRAK, pustaka permainan IFP, praktik KOSP, dan instrumen riset lapangan.

## Buka panduan

Gunakan Node.js 24 dan Python 3.12. Dari akar repo:

```sh
npm ci
python -m pip install --requirement requirements.txt
npm run build
```

Buka `browser/index.html` langsung di browser. Untuk memeriksa rute dan respons Cloudflare secara lokal, jalankan `npm run dev` dan buka alamat yang diberikan Wrangler. `npm run check` mengulang pemeriksaan keluaran yang sudah dibangun.

## Struktur repo

| Folder | Isi |
| --- | --- |
| `research/chapters/` | Laporan bertahap, keputusan awal, dan rancangan SIGRAK |
| `research/catalog/` | Pustaka IFP, pemetaan mekanik, dan rancangan bukti belajar |
| `research/platforms/` | Profil dan telaah situs sumber |
| `research/curriculum/` | Kebijakan, inovasi, dan praktik KSP/KOSP |
| `research/fieldwork/` | Panduan kunjungan, wawancara, observasi, dan lembar catatan |
| `research/data/` | Data terstruktur untuk katalog dan kasus KOSP |
| `research/notes/` | Catatan riset yang dipakai di repo |
| `src/site/` | Manifest bab, templat HTML, gaya, skrip browser, dan aset publik |
| `scripts/` | Pembangun, perender data IFP, pemeriksaan HTML, dan perakit ikon |
| `docs/` | Konteks, progres, tugas, dan panduan deploy |
| `browser/` | Keluaran build lokal dan satu-satunya direktori aset yang dikirim ke Worker |

Edit sumber di `research/` atau `src/site/`. Daftarkan bab baru, urutan, serta skripnya di [manifest halaman](src/site/pages.json). Build akan merender Markdown sebagai HTML dan memeriksa tautan halaman, jangkar, serta berkas keluaran. Bagian isi panduan tetap dapat dibaca ketika JavaScript dimatikan. Pencarian, filter, simulasi, dan formulir interaktif menggunakan JavaScript lokal.

Antarmuka statis mengadaptasi pola [Shadcn Studio](https://github.com/shadcnstudio/shadcn-studio). Ikon dipilih dari [Hugeicons Free](https://github.com/hugeicons/hugeicons) saat build. Aset referensi desain yang tersedia di folder lokal bersifat opsional.

## Lanjutkan dari sesi cloud

Mulai dari [AGENTS.md](AGENTS.md), [konteks riset](docs/CONTEXT.md), [progres](docs/PROGRESS.md), dan [daftar tugas](docs/TASKS.md). Skill [riset-sigrak](.agents/skills/riset-sigrak/SKILL.md) menjelaskan alur agen saat mengubah isi, UI, dan build. Untuk langkah publikasi, lihat [panduan deploy](docs/DEPLOYMENT.md).

Dokumen pengelolaan ada di GitHub dan berada di luar paket web. Repo GitHub dapat dibaca publik, jadi simpan data peserta dan catatan mentah di tempat penyimpanan lokal yang sesuai.
