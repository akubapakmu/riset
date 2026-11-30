# Build dan deploy Cloudflare Workers

## Pratinjau lokal dan CI

Ikuti langkah pemasangan di [README](../README.md), lalu jalankan:

```sh
npm run build
npm run check
npm run deploy:check
npm run dev
```

`deploy:check` adalah simulasi paket tanpa kredensial Cloudflare. `dev` menjalankan Worker lokal. Rute `/` menyajikan ringkasan melalui `_redirects`, alamat bab `.html` tetap berfungsi, dan rute yang hilang mendapat status 404. Alamat lama `/12-peta-empat-situs.html` mengarah ke `/12-peta-situs-riset.html`.

Workflow [Build panduan](../.github/workflows/build.yml) berjalan pada push ke `main` dan pull request. Keluaran valid muncul sebagai artefak `panduan-sigrak`. Build dan deploy berbagi langkah pemasangan Node.js 24, Python 3.12, serta dependensi terkunci. Direktori `browser/` berisi halaman HTML, indeks pencarian hasil render, dan aset yang disiapkan untuk web.

## Peluncuran

1. Di GitHub, buka **Settings → Secrets and variables → Actions**. Simpan `CLOUDFLARE_API_TOKEN` sebagai secret yang memiliki izin edit Workers di akun tujuan. Simpan `CLOUDFLARE_ACCOUNT_ID` sebagai variable atau secret. Cloudflare menyediakan panduan [menjalankan Wrangler dengan GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) dan [membuat token API](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/).
2. Buka **Actions → Deploy Cloudflare Workers → Run workflow**, lalu pilih `main`. Workflow memakai nama Worker `risetsigrak` dari [wrangler.jsonc](../wrangler.jsonc). Periksa nama ini terhadap Worker yang sudah ada di akun tujuan.
3. Buka alamat yang dicatat Wrangler. Periksa `/`, `/rincian-permainan.html`, `/16-kosp-terapan-indonesia-2026.html`, dan `/wawancara-berdasarkan-peran.html`. Uji pencarian dan pastikan `/README.md` serta `/docs/CONTEXT.md` mengembalikan 404.

Jalankan deploy ketika publikasi sudah diputuskan. Push ke `main` hanya memicu build. Workflow deploy ada di [deploy.yml](../.github/workflows/deploy.yml).
