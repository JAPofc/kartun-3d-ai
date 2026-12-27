# Roadmap

Rencana fitur `kartun-3d-ai`. Usulan & diskusi dibuka di **GitHub Discussions**
(kategori *Ideas* untuk usulan, *Q&A* untuk pertanyaan). Usulan yang disetujui
dipindah jadi issue dengan label `enhancement`.

Label yang dipakai: `platform`, `tooling`, `ci`, `docs`, `render`, `good first issue`,
`help wanted`, `bug`, `enhancement`.

## ✅ Rilis 1.1.0 (selesai)

- Release otomatis (zip) tiap tag `v*`
- `new-story.sh`, `install.ps1` (Windows), template issue & PR, `SECURITY.md`
- Dockerfile render, GIF demo K1–K3, CI job template

## ✅ Rilis 1.2.0 (selesai)

- Installer cek prasyarat (Node ≥ 20, ffmpeg) + opsi `--repair`
- 5 platform baru: GitHub Copilot, Trae, Qwen Code, JetBrains AI, Devin
- `new-character.sh` + kartu karakter tetap di `characters/`
- `story-from-url.mjs` — bahan naskah dari satu tautan (hasil wajib ditulis ulang)
- `render-batch.sh` — render berurutan + ringkasan
- `yt-publish.mjs` — judul, deskripsi, bab timestamp (tidak mengunggah)
- Snapshot visual K1–K3 di CI + deteksi regresi (`scripts/visual_diff.py`)
- `.github/dependabot.yml` — npm, GitHub Actions, Docker
- Discussions + ROADMAP + label

## 🔭 Berikutnya (belum dijadwalkan)

- [ ] Copilot: instruksi path-specific (`.github/instructions/*.instructions.md`) untuk folder cerita
- [ ] Trae: skill `.trae/skills/kartun-3d/` sebagai alternatif rule
- [ ] `install.ps1` diuji di CI Windows (saat ini belum punya uji otomatis)
- [ ] Subtitle SRT otomatis dari `naskah/` + timing `shots/`
- [ ] Unggah YouTube langsung dari `yt-publish.mjs` (opsional, pakai kredensial sendiri)
- [ ] Varian aspek 16:9 untuk video panjang

Ide lain? Buka thread di **Discussions → Ideas**.
