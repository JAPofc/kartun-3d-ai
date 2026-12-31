# 🎬 Kartun 3D AI

### Satu skill, semua AI. Shorts/Reels kartun 3D dari kisah nyata yang absurd.

<video src="assets/teaser.mp4" autoplay muted loop playsinline width="360"></video>

![Contoh K1 — Australia vs Burung Emu](assets/preview-K1-b.png)

**Kartun 3D AI** mengubah cerita nyata yang absurd — seperti Australia yang pernah kalah perang
sama burung emu — menjadi video Shorts/Reels 9:16 (30-35 detik): karakter kartun 2D datar
ber-tinta yang hidup di dunia 3D berwarna, dengan *depth-of-field*, kamera meluncur, dan narasi
energik. Pasang skill ini di AI favoritmu, lalu cukup mengetik.

[![Platform](assets/badges/platform.svg)](#-platform)
[![Engine](assets/badges/engine.svg)](https://www.remotion.dev)
[![Format](assets/badges/format.svg)](#)
[![Contoh](assets/badges/contoh.svg)](#-contoh)
[![Status](assets/badges/status.svg)](#)
[![CI](https://github.com/JAPofc/kartun-3d-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/JAPofc/kartun-3d-ai/actions)
[![Node](assets/badges/node.svg)](https://nodejs.org)

---

## 📑 Daftar Isi

1. [Kamu dapat apa](#-kamu-dapat-apa)
2. [Platform](#-platform)
3. [Mulai dalam 2 menit](#-mulai-dalam-2-menit)
4. [Contoh](#-contoh)
5. [Cara kerja](#-cara-kerja)
6. [Prompt siap pakai](#-prompt-siap-pakai)
7. [Isi paket](#-isi-paket)
8. [Troubleshooting & FAQ](#-troubleshooting--faq)
9. [Pengembangan & kontribusi](#-pengembangan--kontribusi)

---

## ✨ Kamu dapat apa?

| | |
|---|---|
| 🎥 **3 contoh siap render** | K1 *Perang Emu* (33 d) · K2 *Bug Komputer* (35 d) · K3 *Napoleon vs Kelinci* (30 d) |
| 🧠 **Aturan gaya lengkap** | hook, eskalasi 3 beat, kalimat "untungnya/sayangnya", twist, tabel shot, kamera, depth-of-field |
| 🎨 **Engine Remotion + three.js** | karakter kartun Canvas2D, dunia 3D, post-processing, musik & SFX sintetis tanpa lisensi |
| 🗂️ **Katalog 71 gaya** | 8 keluarga; 11 siap render sekarang (6 kartun + 5 kertas), 60 menunggu renderer baru — [detailnya](styles/README.md) |
| 🔊 **Audio otomatis** | narasi (TTS/rekaman), musik, SFX, finishing ke **-14 LUFS** (standar YouTube/TikTok) |
| 🔌 **16 platform** | satu isi skill, adaptor per platform — tinggal pasang |
| 📱 **Format vertikal** | 1080×1920, 30 fps, 30-35 detik, teks di area aman |

## 🧰 Platform

| Platform | Perintah | Render video |
|---|---|---|
| Claude Code | `./install.sh claude` | ✅ penuh |
| Antigravity | `./install.sh antigravity` | ✅ penuh |
| Gemini CLI | `./install.sh gemini` | ✅ penuh |
| Codex | `./install.sh codex` | ✅ penuh |
| Cursor | `./install.sh cursor` | ✅ penuh |
| Windsurf / Devin | `./install.sh windsurf` | ✅ penuh |
| Aider | `./install.sh aider` | ✅ penuh |
| Cline | `./install.sh cline` | ✅ penuh |
| Roo Code | `./install.sh roo` | ✅ penuh |
| OpenCode | `./install.sh opencode` | ✅ penuh |
| GitHub Copilot | `./install.sh copilot` | ✅ penuh |
| Trae | `./install.sh trae` | ✅ penuh |
| Qwen Code | `./install.sh qwen` | ✅ penuh |
| JetBrains AI | `./install.sh jetbrains` | ✅ penuh |
| Devin | `./install.sh devin` | ✅ penuh |
| ChatGPT | buka [`platforms/chatgpt`](platforms/chatgpt/README.md) | ✍️ naskah + tabel shot |
| Gemini app | copy-paste [`chat-prompt.md`](platforms/chatgpt/chat-prompt.md) | ✍️ naskah + tabel shot |

> **Kenapa ChatGPT/Gemini app cuma "penulis"?** Mereka tidak menjalankan Node.js + Remotion.
> Di sana skill ini berperan sebagai **penulis + sutradara**: riset fakta, naskah 75-90 kata,
> tabel shot — lalu menuliskan **instruksi serah terima** yang bisa ditempel ke agent coding
> untuk dirender. Alurnya: ChatGPT bikin naskah → Claude Code/Antigravity render.

## 🚀 Mulai dalam 2 menit

```bash
git clone https://github.com/JAPofc/kartun-3d-ai.git
cd kartun-3d-ai
./install.sh                 # semua platform
./install.sh claude          # atau satu platform
./install.sh --list          # daftar platform + tujuan (+ cek prasyarat)
./install.sh --repair claude # pasang ulang berkas aturan (template/ dibiarkan)
./install.sh --dry-run claude
./install.sh --uninstall claude
```

**Windows (PowerShell):** padanannya ada di [`install.ps1`](install.ps1) — `./install.ps1 claude`
(opsi `--list`, `--dry-run`, `--uninstall`, `-Global` juga didukung).

Lalu buka agent coding di folder proyek dan kirim prompt pertama:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Lanjut dengan ceritamu:

```
Pakai skill kartun-3d. Cerita: "Kucing bernama Stubbs jadi wali kota di Alaska selama 20 tahun".
Riset faktanya, tulis naskah 30 detik, tunjukin ke aku dulu.
```

**Prasyarat** (hanya untuk platform yang render): [Node.js 20+](https://nodejs.org) dan
[ffmpeg](https://ffmpeg.org) terpasang di PATH.

**Render di Docker** (opsional): `docker build -t kartun-3d .` lalu jalankan render di dalam
container — cocok untuk VPS tanpa GPU (sudah diset `REMOTION_GL=swangle`). Lihat [`Dockerfile`](Dockerfile).

## 🎞️ Contoh

| K1 · Perang Emu (1932) | K2 · Bug Komputer (1947) | K3 · Napoleon vs Kelinci (1807) |
|---|---|---|
| ![K1](assets/demo-K1.gif) | ![K2](assets/demo-K2.gif) | ![K3](assets/demo-K3.gif) |
| ![K1](assets/preview-K1-b.png) | ![K2](assets/preview-K2-b.png) | ![K3](assets/preview-K3-b.png) |

Render ±3-6 menit per video. Karakter kartun 2D ber-tinta di dunia 3D penuh warna.

## 🧠 Cara kerja

```
riset fakta → naskah 75-90 kata → narasi mp3 (TTS/rekaman, ×1,07)
→ tabel shot → dunia 3D + karakter → overlay → cek still → render → finish (-14 LUFS)
```

1. **Riset** — satu kejadian nyata yang absurd, lengkap dengan sumber.
2. **Naskah** — 75-90 kata (≈2,8 kata/detik): hook → setting → eskalasi 3 beat → puncak →
   "Untungnya…/Sayangnya…" → twist. Lelucon wajib dari fakta nyata.
3. **Narasi** — TTS (mis. ElevenLabs) atau rekaman, disimpan di `public/vo_k/<ID>.mp3`.
4. **Tabel shot** — 10-14 shot: rentang detik, kamera, aksi, teks overlay, audio.
5. **Animasi** — dunia 3D dibangun dari `props3d`, karakter digambar sebagai kartu `Sprite`.
6. **Render** — Remotion merender 1080×1920 @ 30 fps, lalu `tools/finish.mjs` menormalkan
   suara ke -14 LUFS dan memeriksa frame beku.

💡 **Kerangka otomatis:** jalankan
`bash template/tools/new-story.sh V4 "Kucing Stubbs jadi wali kota"` — script akan membuat
`naskah/V4.md` (fakta + naskah) dan `shots/V4.md` (tabel shot siap isi).

## 💬 Prompt siap pakai

Semua prompt ada di [`PROMPTS.md`](PROMPTS.md): mulai projek, cerita baru, ide topik,
gambar karakter, dan revisi per shot ("Shot di detik 12, kameranya kedeketan…").
Prompt khusus tiap platform ada di [`docs/PROMPTS-PER-PLATFORM.md`](docs/PROMPTS-PER-PLATFORM.md).

Beberapa ide topik yang sudah terbukti lucu:

- Kucing Stubbs, wali kota Talkeetna (Alaska) selama 20 tahun
- Perang Babi 1859: AS vs Inggris gara-gara satu babi
- Tentara Jepang yang terus "berperang" sampai 1974
- Kaisar Norton, orang biasa yang nobatin diri jadi kaisar AS
- Wojtek, beruang yang jadi tentara Polandia

## 📦 Isi paket

```
kartun-3d-ai/
├── SKILL.md            ← sumber kebenaran (aturan gaya + alur kerja)
├── PROMPTS.md          ← prompt siap pakai
├── install.sh          ← pemasang lintas platform (--list/--dry-run/--uninstall/--repair/--global)
├── install.ps1         ← padanan Windows PowerShell
├── Makefile            ← make sync | test | install | zip
├── package.json        ← npm run sync | test | install:<platform>
├── ROADMAP.md          ← rencana & status fitur (diskusi di GitHub Discussions)
├── Dockerfile          ← render environment (Remotion + ffmpeg), swangle default
├── CHANGELOG.md        ← riwayat versi
├── CONTRIBUTING.md     ← cara menambah platform / berkontribusi
├── SECURITY.md         ← cara lapor kerentanan
├── THIRD-PARTY-NOTICES.md  ← lisensi dependensi template
├── docs/
│   ├── PLATFORM-MATRIX.md     ← matriks detail tiap platform
│   ├── PROMPTS-PER-PLATFORM.md← prompt khusus tiap platform
│   ├── FAQ.md                 ← FAQ & troubleshooting lanjutan
│   └── PUBLISH.md             ← panduan publikasi GitHub
├── scripts/
│   ├── sync.py         ← bangun ulang file platform dari SKILL.md
│   └── selftest.sh     ← tes instalasi semua platform
├── styles/             ← katalog 71 gaya (catalog.json) + pemetaan style sumber
├── .github/
│   ├── workflows/ci.yml      ← CI: drift + selftest + tsc + smoke render
│   ├── workflows/release.yml ← zip otomatis tiap tag v*
│   ├── ISSUE_TEMPLATE/       ← template bug & usulan
│   └── PULL_REQUEST_TEMPLATE.md
├── .nvmrc              ← Node 20
├── assets/             ← teaser + GIF demo + gambar preview (K1/K2/K3)
├── template/           ← engine Remotion + contoh audio (K1/K2/K3)
│   └── tools/new-story.sh   ← kerangka naskah + tabel shot
├── Tutorial How To Use.pdf   ← panduan bergambar (jalur Claude Code, Windows)
└── platforms/
    ├── claude-code/    → ~/.claude/skills/kartun-3d/
    ├── antigravity/    → AGENTS.md + .agents/rules/kartun-3d.md
    ├── gemini/         → GEMINI.md
    ├── codex/          → AGENTS.md
    ├── opencode/       → AGENTS.md
    ├── cursor/         → .cursor/rules/kartun-3d.mdc
    ├── windsurf/       → .devin/rules/kartun-3d.md (fallback .windsurf/rules/)
    ├── aider/          → CONVENTIONS.md + .aider.conf.yml
    ├── cline/          → .clinerules (juga dipakai .roo/rules/)
    └── chatgpt/        → Custom GPT + prompt tempel
```

## ❓ Troubleshooting & FAQ

Ringkasan cepat di sini; daftar lengkapnya ada di [`docs/FAQ.md`](docs/FAQ.md).

| Gejala | Penyebab & solusi |
|---|---|
| `npm install` error peer dependency | Semua dependency sudah di-pin di `template/package.json` — install harus bersih |
| `Error creating WebGL context` | Linux tanpa GPU → `remotion.config.ts` otomatis pakai `swangle` (override: `REMOTION_GL=angle\|swangle\|...`) |
| `ffmpeg` tidak ditemukan | Wajib pasang ffmpeg dan pastikan ada di PATH (`./install.sh --list` menampilkan status prasyarat) |
| Snapshot visual gagal di CI | Ada regresi tampilan — lihat artifact `snapshot-hasil`; kalau perubahan disengaja: `python3 scripts/visual_diff.py --update <hasil> template/snapshots/baseline` |
| Render lambat / RAM penuh | Gaya 3D makan RAM; tutup aplikasi berat, `--concurrency=2` |
| Disk penuh saat render | Remotion menyalin `public/` ke temp tiap render — bersihkan `remotion-webpack-bundle-*` di folder temp |
| Aturan tidak terbaca | Pastikan file di lokasi yang benar — lihat [`platforms/`](platforms/) masing-masing |

## 🛠️ Pengembangan & kontribusi

Aturan gaya hidup di **`SKILL.md`** — itu sumber kebenarannya. Setelah mengubahnya, jalankan:

```bash
python3 scripts/sync.py     # bangun ulang semua file di platforms/
```

Selalu ada dua jaring pengaman di repo ini:

- **`scripts/selftest.sh`** — memasang semua platform ke folder sementara lalu memeriksa
  setiap file yang diharapkan ada. Jalankan lokal: `bash scripts/selftest.sh`.
- **CI** (`.github/workflows/ci.yml`) — tiap push: (1) menjalankan `sync.py` dan menolak
  kalau ada file platform yang drift, (2) menjalankan `selftest.sh`, (3) job template,
  (4) job visual (regresi piksel K1–K3).

Kamu juga bisa ikut menambal: tambah platform baru = buat folder `platforms/<nama>/`,
daftarkan di `scripts/sync.py` dan `install.sh`, lalu jalankan `sync.py`.

**Alat template** (`template/tools/`, lihat `README-tools.txt`):

- `new-story.sh <ID> "<topik>"` — kerangka naskah + tabel shot
- `new-character.sh <nama> "<desk>"` — kartu karakter tetap di `characters/`
- `story-from-url.mjs <url> [ID]` — bahan naskah dari satu tautan berita (**tulis ulang**, jangan disalin)
- `render-batch.sh K1 K2 K3` — render berurutan + finish, ringkasan di akhir
- `yt-publish.mjs <ID>` — judul, deskripsi, dan bab timestamp → `publish/<ID>.md` (tidak mengunggah)

**Snapshot visual**: job `visual` di CI merender still K1–K3 lalu membandingkannya dengan
`template/snapshots/baseline/` lewat `scripts/visual_diff.py`. Dependabot memantau dependensi
(`.github/dependabot.yml`).

Dokumen pendukung: [`CHANGELOG.md`](CHANGELOG.md) · [`CONTRIBUTING.md`](CONTRIBUTING.md) ·
[`docs/PLATFORM-MATRIX.md`](docs/PLATFORM-MATRIX.md) · [`docs/QA.md`](docs/QA.md) · [`FAILURES.md`](FAILURES.md) · [`styles/`](styles/README.md) ·
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) · [`LICENSE`](LICENSE).

Pintasan perintah: `make sync`, `make test`, `make install PLATFORM=claude`, `make zip`,
atau `npm run install:gemini`. Cek `./install.sh --list` dan `./install.sh --dry-run <platform>`.

## 📄 Lisensi

Hak cipta © 2026 JAPofc. Boleh dipakai dan dibagikan untuk tujuan **non-komersial** dengan atribusi
(nama JAPofc dan tautan repo ini). Tidak boleh dijual atau diperjualbelikan. Teks lengkap ada di
[`LICENSE`](LICENSE).
