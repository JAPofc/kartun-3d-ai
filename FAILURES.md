# Log kegagalan

Catatan masalah nyata yang pernah terjadi, penyebabnya, dan cara mengatasinya.
Tambahkan entri baru di bagian atas. Format: tanggal · gejala · penyebab · solusi.

## 2026-12-27 · Render penuh K1 gagal di sandbox 2 GB RAM
- **Gejala:** proses render berhenti dengan `Killed` sejak frame 0.
- **Penyebab:** render 1080×1920 dengan Chromium dan three.js melebihi RAM yang tersedia.
- **Solusi:** `SCALE=0.5 CONCURRENCY=1` (540×960). Untuk hasil 1080×1920, pakai mesin dengan RAM lebih besar.

## 2026-12-27 · Timeout 33 detik di frame 13
- **Gejala:** `waiting for the page to render the React component ... timeout 33000ms`.
- **Penyebab:** batas default Remotion 30 detik terlalu pendek di mesin lambat.
- **Solusi:** `--timeout=120000` sudah dipasang di `render-batch.sh` (lewat `TIMEOUT_MS`).

## 2026-12-27 · Disk penuh saat menyalin paket ke PowerShell
- **Gejala:** `No space left on device` saat `install.ps1` memasang platform.
- **Penyebab:** `Copy-Tree` menyalin `template/node_modules` (~1 GB) lalu baru menghapusnya.
- **Solusi:** penyalinan sekarang melewati `node_modules`, `.git`, dan `out` sejak awal.

## 2026-12-27 · Badge README gagal dimuat di browser
- **Gejala:** badge tampil sebagai ikon gambar rusak, hanya teks alt yang terlihat.
- **Penyebab:** badge dari layanan luar (shields.io) tidak dimuat di browser pengguna, padahal HTTP 200 dari sandbox.
- **Solusi:** badge dibuat sebagai SVG lokal di `assets/badges/`. Verifikasi harus dilakukan dari sisi pengguna, bukan hanya dari server.

## 2026-12-27 · CI template gagal: `new-story.sh` dijalankan dari root
- **Gejala:** job template gagal dengan "jalankan dari root proyek".
- **Penyebab:** skrip dipanggil dengan path dari root paket, sedangkan skrip mengharapkan `src/` di folder kerjanya.
- **Solusi:** job memakai `working-directory: template`.

## 2026-12-27 · CI merah saat repo masih private
- **Gejala:** workflow tidak berjalan atau gagal saat repo private.
- **Solusi:** repo dibuat publik, lalu CI hijau.

## 2026-12-27 · Dependensi template gagal dipasang (ERESOLVE)
- **Gejala:** `npm install` gagal dengan konflik peer dependency `@react-three/postprocessing`.
- **Solusi:** semua dependensi template di-pin ke versi yang diuji.
