# FAQ & Troubleshooting

## Umum

**Apa itu paket ini?**
Aturan gaya + engine Remotion/three.js untuk membuat Shorts/Reels 9:16 (30-35 detik)
bergaya kartun 3D dari kisah nyata yang absurd. Dipakai lewat 16 platform AI (15 terpasang + ChatGPT manual).

**Kenapa gaya ini "berat"?**
Setiap frame dirender 3D penuh + post-processing (ink, blur, bloom). Rata-rata
**±3-6 menit per video** di laptop biasa. Tutup aplikasi berat saat render.

**Butuh apa saja?**
- Node.js 20+ (`node -v`)
- ffmpeg di PATH (`ffmpeg -version`)
- Salah satu platform AI yang didukung (buat merender: Claude Code, Antigravity,
  Gemini CLI, Codex, Cursor, Windsurf, Aider, Cline, Roo, OpenCode)

**ChatGPT / Gemini app bisa render?**
Tidak — mereka tidak menjalankan Node/Remotion. Di sana paket ini jadi
penulis + sutradara (naskah + tabel shot), lalu hasilnya diserahkan ke agent coding.

## Instalasi

**`install.sh` di Windows?**
Pakai Git Bash, atau `install.ps1` di PowerShell (`./install.ps1 claude`).
Cek dulu dengan `./install.sh --list` / `./install.ps1 --list`.

**Aturan tidak terbaca platform saya.**
Lihat [`docs/PLATFORM-MATRIX.md`](PLATFORM-MATRIX.md) — tiap platform punya lokasi
file dan mode aktif yang berbeda.

**`AGENTS.md` ketimpa.**
Antigravity, Codex, dan OpenCode memakai `AGENTS.md` yang sama. Dipasang barengan,
isi terakhir menang. Ini memang desainnya; kalau butuh beda, pisahkan.

## Render

**`Error creating WebGL context`**
Linux/VPS tanpa GPU. `remotion.config.ts` otomatis memakai `swangle`. Override:
`REMOTION_GL=angle npx remotion render ...`

**`npm install` gagal (peer dependency)**
Sudah diperbaiki: semua dependency di-pin. Kalau masih gagal, hapus `node_modules`
dan `package-lock.json` di `template/`, lalu `npm install` lagi.

**Disk penuh saat render**
Remotion menyalin `public/` ke folder temp tiap render. Bersihkan
`remotion-webpack-bundle-*` di folder temp.

**Render sangat lambat**
Turunkan `--concurrency=2` (atau 1), tutup aplikasi berat, dan pastikan SFX/musik
yang besar tidak dipakai ulang tiap frame.

**Hasil render "frame beku"**
`tools/finish.mjs` akan memberi peringatan. Penyebab umum: shot diam tanpa push-in,
atau adegan yang tidak berubah.

## Lisensi & Thanksgiving

**Boleh jual / pakai komersial?**
Materi orisinal di repo ini bebas dipakai. `template/` berasal dari paket
`kartun-3d` open-source yang **tanpa lisensi** — cek dulu ke pencipta aslinya
sebelum dijual. Detail: [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

**Musik & SFX aman?**
Ya — disintesis dari nol oleh `tools/audio.mjs`, tanpa sampel berlisensi.
Narasi contoh `public/vo_k/*.mp3` berasal dari paket asli.

## Masih mentok?

Buka [issue baru](https://github.com/JAPofc/kartun-3d-ai/issues/new/choose) dengan
lengkapi: platform, OS, `node -v`, output error, dan langkah reproduksi.
