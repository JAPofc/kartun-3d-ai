# Claude Code

Skill ini versi portable dari repo aslinya. Pasang dengan satu perintah:

```bash
./install.sh claude
```

Perintah itu menyalin seluruh paket ini ke `~/.claude/skills/kartun-3d/` (termasuk `SKILL.md`,
`PROMPTS.md`, dan `template/`). Struktur akhir:

```
~/.claude/skills/kartun-3d/
├── SKILL.md          ← aturan gaya + alur kerja
├── PROMPTS.md        ← prompt siap copy-paste
├── template/         ← engine Remotion + contoh audio
└── platforms/        ← adaptor platform lain (tidak dipakai Claude Code)
```

## Pakai

Buka Claude Code di folder proyek, lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

## Catatan

- **Windows**: folder skill ada di `C:\Users\<Nama>\.claude\skills\kartun-3d\`. Tutorial
  bergambar langkah demi langkah ada di `Tutorial How To Use.pdf` (di paket ini).
- Kalau kamu tidak butuh adaptor platform lain, blok `platforms/` boleh dihapus setelah dipasang.
- `SKILL.md` di root paket dan `platforms/claude-code/SKILL.md` isinya identik (yang di root
  sumber kebenarannya; regenerate dengan `python3 scripts/sync.py`).
