# Third-Party Notices

Bagian `template/` adalah proyek video **Remotion + three.js**. Dependensi utamanya:

| Paket | Lisensi |
|---|---|
| `remotion`, `@remotion/cli`, `@remotion/bundler`, `@remotion/renderer`, `@remotion/google-fonts`, `@remotion/three` | Remotion License (SSPL-ish / commercial for hosted rendering) — cek [remotion.dev](https://www.remotion.dev) |
| `three` | MIT |
| `@react-three/fiber`, `@react-three/postprocessing`, `postprocessing` | MIT |
| `react`, `react-dom` | MIT |
| `world-atlas`, `topojson-client` | CC BY / BSD — cek masing-masing paket |
| `@types/*`, `typescript` | MIT / Apache-2.0 |

## Katalog gaya

Sebagian entri di `styles/catalog.json` (47 gaya baru) diadaptasi sebagai data katalog —
palet, keluarga, dan konsep tampilannya — dari proyek
[reel-skills](https://github.com/satyaxbt/reel-skills) yang berlisensi MIT:

> Copyright (c) 2026 reel-skills contributors
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this
> software and associated documentation files (the "Software"), to deal in the Software
> without restriction, including without limitation the rights to use, copy, modify, merge,
> publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons
> to whom the Software is furnished to do so, subject to the following conditions: The above
> copyright notice and this permission notice shall be included in all copies or substantial
> portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

Adaptasi di repo ini hanya pada level katalog: nama, `id`, deskripsi kamera, dan ringkasan
ditulis ulang dalam bahasa Indonesia mengikuti format katalog kartun. Tidak ada kode,
`story.js`, gambar/storyboard, atau teks `SKILL.md` dari reel-skills yang disalin. Pemetaan
66 style sumber ke entri katalog (termasuk 19 yang di-dedup ke gaya kartun yang sudah ada)
ada di `styles/README.md`.

## Aset

- **Musik & SFX** di `template/public/` disintesis dari nol oleh `tools/audio.mjs`
  (tanpa sampel berlisensi) — aman dipakai komersial.
- **Narasi contoh** `public/vo_k/*.mp3` berasal dari paket asli.

## Alat luar

- **ffmpeg** (wajib untuk finishing audio & pengecekan frame beku) — GPL/LGPL, tergantung build.
- **Node.js 20+** — MIT.

> Daftar ini bersifat informasi. Selalu cek lisensi masing-masing paket lewat
> `npm view <paket> license` sebelum dipakai dalam produk komersial.
