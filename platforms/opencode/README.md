# OpenCode

OpenCode membaca `AGENTS.md` (global + proyek). Bonus: OpenCode juga membaca skill Claude Code
di `~/.claude/skills/` — jadi `./install.sh claude` **sudah otomatis** mendukung OpenCode.

## Pasang

```bash
./install.sh opencode          # per-proyek: <proyek>/AGENTS.md
./install.sh opencode --global # global:   ~/.config/opencode/AGENTS.md
```

## Alternatif via opencode.json

Kalau kamu sudah punya `opencode.json`, cukup tambahkan path-nya ke `instructions`
(tanpa menyalin file):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["platforms/opencode/AGENTS.md"]
}
```

## Pakai

```bash
opencode        # di folder proyek
```

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

OpenCode bisa menjalankan Node.js/Remotion → alur lengkap sampai `_final.mp4`.
