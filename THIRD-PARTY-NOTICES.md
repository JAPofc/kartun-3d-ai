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

## Aset

- **Musik & SFX** di `template/public/` disintesis dari nol oleh `tools/audio.mjs`
  (tanpa sampel berlisensi) — aman dipakai komersial.
- **Narasi contoh** `public/vo_k/*.mp3` berasal dari paket asli.

## Alat luar

- **ffmpeg** (wajib untuk finishing audio & pengecekan frame beku) — GPL/LGPL, tergantung build.
- **Node.js 20+** — MIT.

> Daftar ini bersifat informasi. Selalu cek lisensi masing-masing paket lewat
> `npm view <paket> license` sebelum dipakai dalam produk komersial.
