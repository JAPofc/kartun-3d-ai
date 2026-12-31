# Changelog

Semua perubahan penting di repositori ini dicatat di sini.
Format: [Keep a Changelog](https://keepachangelog.com/id/).

## [Belum dirilis]

### Tambah
- Preset 6 gaya kartun di engine (`LOOK-<id>` pada `src/index.tsx`, `LOOKS` di `grade.ts`) dengan pratinjau still. K1–K3 tidak berubah (diverifikasi 0,000% selisih terhadap baseline).
- `styles/catalog.json` — katalog gaya + `scripts/validate_styles.py`. Gambar contoh dan video belum dibuat.
- Katalog gaya diperluas dari 24 menjadi **71 gaya** dengan mengadaptasi 66 style dari
  katalog gaya eksternal berlisensi MIT sebagai entri katalog kartun:
  47 entri baru (`mesin: baru`, palet dari `pack.json` sumber, nama/deskripsi ditulis ulang
  dalam bahasa Indonesia) + 19 style yang di-dedup ke gaya kartun yang sudah ada. Dua keluarga
  baru dengan nama katalog kartun: `datar-dan-stiker` dan `permainan-dan-retro`, jadi total
  8 keluarga. Yang siap render tetap 11 (6 kartun + 5 kertas); 60 gaya menunggu renderer baru.
  Pemetaan lengkapnya di `styles/README.md`. `validate_styles.py` tidak lagi mengunci jumlah
  ke 24 — sekarang memeriksa kecocokan field `jumlah` dan `keluarga` dengan isi katalog.
- Renderer untuk 60 gaya yang sebelumnya `mesin: baru`: 5 gaya kertas baru masuk renderer
  `PaperScene` (`PAPER-<id>`, total 10 gaya kertas), 55 gaya sisanya dapat renderer demo
  galeri `STYLE-<id>` di `template/src/styles/` (adegan SVG 5 detik per gaya; palet, garis,
  dan tekstur mengikuti katalog). Di katalog, 5 gaya menjadi `mesin: kertas` dan 55 gaya
  menjadi `mesin: galeri` — semua 71 gaya kini bisa dirender (galeri = preview demo,
  bukan cerita penuh per gaya).
- `LICENSE` — non-komersial dengan atribusi (JAPofc). `docs/QA.md`, `FAILURES.md`.
- Pencahayaan malam untuk `kartun-neon-malam` (preset `night` di engine, langit malam lewat `scene.background`).
- `tekstur` dan `garis` dari katalog masuk ke engine (grain dan lebar garis).
- Renderer kertas-dan-cetak: `PAPER-potongan-kertas`, `PAPER-kolase-majalah`, `PAPER-blueprint`, `PAPER-papan-tulis`, `PAPER-zine-riso`.
- Galeri pratinjau 71 gaya di `styles/gallery/` (lembar per keluarga dari sweep render
  `STYLE-<id>`/`PAPER-<id>`/K1–K3) + panduan memilih gaya di `styles/README.md`; dibangun
  ulang dengan `scripts/make_gallery.py`.
- Smoke render CI per keluarga di job template (satu `STYLE-<id>` wakil tiap keluarga
  galeri + satu `PAPER-<id>`).

### Perbaiki
- Hasil audit visual sweep 60 komposisi baru: poligon kanan `versus` tidak ter-render
  (satu titik kurang interpolasi), layar `crt-matrix-hijau` kosong (arrow function tanpa
  `return`), label `potongan-xray` luber keluar frame, `probabilitas-fisika` digambar
  ulang sebagai lintasan balistik yang mendarat menyebar, caption `kota-low-poly`/
  `low-poly-ps1` tertutup gedung (batas bawah bangunan kini selalu di atas caption),
  blob `gerak-cair` kini kurva halus, matahari `garis-mendidih` terisi warna, dan
  override tinta kontras-aman untuk `manusia-tongkat`, `shorts-game-voxel`,
  `diorama-piksel`, `avatar-blok`, `kutipan-kinetik`.

## [1.2.1] — 2026-12-28

### Perbaiki
- **Badge README** — badge shields.io gagal dimuat di browser (tampil teks alt). Kini badge berupa SVG lokal
  di `assets/badges/` (tidak bergantung pada layanan luar); badge CI memakai badge bawaan GitHub.
- **`install.ps1`** — menyalin `template/` kini melewati `node_modules`/`.git`/`out` sejak awal (sebelumnya
  menyalin dulu lalu menghapus, bisa memenuhi disk ±1 GB).
- **`render-batch.sh`** — memakai `--timeout=120000` (sebelumnya default 30 detik → gagal di frame 13).

### Tambah
- `scripts/selftest.ps1` — tes install.ps1 (26 cek); job CI `install-windows` di `windows-latest`.
- `render-batch.sh`: opsi `FRAMES=0-89` (render sebagian untuk uji cepat) dan `SCALE=0.5` (RAM ≤ 2 GB).

## [1.2.0] — 2026-12-27

### Tambah
- **5 platform baru**: GitHub Copilot (`.github/copilot-instructions.md`), Trae (`.trae/rules/`),
  Qwen Code (`QWEN.md`), JetBrains AI (`.aiassistant/rules/` + `AGENTS.md`), Devin (`.devin/rules/`).
  Total 16 platform (15 terpasang + ChatGPT manual).
- **Installer** (`install.sh`): cek prasyarat (Node ≥ 20, ffmpeg) di `--list` & `--dry-run`/akhir
  instalasi; opsi `--repair` (pasang ulang berkas aturan, `template/` dibiarkan).
- **`template/tools/new-character.sh`** — kartu karakter tetap di `characters/<nama>.md`.
- **`template/tools/story-from-url.mjs`** — bahan naskah dari satu tautan (kerangka; wajib ditulis ulang).
- **`template/tools/render-batch.sh`** — render beberapa komposisi berurutan + ringkasan.
- **`template/tools/yt-publish.mjs`** — judul, deskripsi, dan bab timestamp → `publish/<ID>.md` (tidak mengunggah).
- **Snapshot visual di CI** — job `visual` merender K1–K3 dan membandingkan dengan
  `template/snapshots/baseline/` (`scripts/visual_diff.py`); artifact tersimpan saat gagal.
- **`.github/dependabot.yml`** — pembaruan mingguan untuk npm (`template/`), GitHub Actions, dan Docker.
- **GitHub Discussions** + **`ROADMAP.md`**.

### Ubah
- `scripts/sync.py` membangun 5 platform baru; `scripts/selftest.sh` menguji platform baru,
  `--uninstall`, `--repair`, dan `--dry-run`.
- `install.ps1` mendukung platform baru + `-Repair`.
- CI job template kini juga menguji `yt-publish.mjs` dan `new-character.sh`.
- `package.json` versi 1.2.0 (sebelumnya masih 1.0.0) dan skrip `install:<platform>` baru.
- README, PLATFORM-MATRIX, FAQ, dan PUBLISH diperbarui ke 16 platform.

## [1.1.0] — 2026-12-27

### Tambah
- **GitHub Release v1.0.0** — tag + arsip zip otomatis (workflow `release.yml`, aktif tiap tag `v*`).
- **CI diperkuat** — job `template`: `npm ci` + `tsc --noEmit` + smoke render still K1 +
  uji `new-story.sh`.
- **`template/tools/new-story.sh <ID> "<topik>"`** — kerangka `naskah/<ID>.md` + `shots/<ID>.md`.
- **`install.ps1`** — padanan Windows PowerShell (list/dry-run/uninstall/global).
- **Template GitHub** — issue (bug/usulan) + PR template, `SECURITY.md`.
- **GIF demo** K1/K2/K3 di `assets/`.
- **`Dockerfile`** — environment render reproduksi (ffmpeg + Chromium deps, `swangle`).
- **`docs/FAQ.md`** dan **`docs/PROMPTS-PER-PLATFORM.md`**.

## [1.0.0] — 2026-12-27

Rilis pertama paket lintas platform.

### Tambah
- Paket skill **kartun-3d** yang dipakai di **11 platform**: Claude Code, ChatGPT,
  Gemini CLI, Antigravity, Codex, Cursor, Windsurf/Devin, Aider, Cline, Roo Code, OpenCode.
- `install.sh` lintas platform dengan `--list`, `--dry-run`, `--uninstall`, dan `--global`.
- 3 contoh video siap render: **K1** Perang Emu, **K2** Bug Komputer, **K3** Napoleon vs Kelinci.
- `SKILL.md` sebagai sumber kebenaran + `PROMPTS.md` berisi prompt siap pakai.
- `scripts/sync.py` untuk membangun ulang semua file platform dari `SKILL.md`.
- `scripts/selftest.sh` + CI (cek drift file platform & selftest) di `.github/workflows/ci.yml`.
- Galeri preview (`assets/`) dan video teaser.
- Adaptor ChatGPT: Custom GPT (`gpt-instructions.md`) + prompt tempel (`chat-prompt.md`).

### Diperbaiki (dari paket asli)
- Semua dependency di-pin — `npm install` yang tadinya gagal (peer conflict) kini bersih.
- Pemilihan renderer GL otomatis di `template/remotion.config.ts`: `angle` di Mac/Windows,
  `swangle` di Linux tanpa GPU (memperbaiki "Error creating WebGL context").
