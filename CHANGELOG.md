# Changelog

Semua perubahan penting di repositori ini dicatat di sini.
Format: [Keep a Changelog](https://keepachangelog.com/id/).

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
