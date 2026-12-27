# Google Antigravity

Antigravity membaca aturan dari `AGENTS.md` / `GEMINI.md` (always-on) dan
`.agents/rules/*.md` (modular, dengan trigger).

## Pasang

```bash
# per-proyek (direkomendasikan — aturan ikut ke Git):
./install.sh antigravity

# semua proyek di mesin ini:
./install.sh antigravity --global
```

Hasil pasang per-proyek:

```
<folder-proyek>/
├── AGENTS.md                      ← penunjuk (always-on)
├── .agents/rules/kartun-3d.md     ← aturan penuh, trigger: model_decision
└── template/                      ← copy dari paket ini (engine Remotion)
```

Rule-nya `model_decision`, jadi Antigravity cuma memuatnya saat task-nya cocok
("kartun 3D", "video cerita kartun", "sejarah absurd", dll) — hemat token.

## Pakai

Buka Antigravity di folder proyek, lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Antigravity bisa menjalankan Node.js/Remotion → alur lengkap sampai `_final.mp4`.

## Catatan

- File `.agents/rules/kartun-3d.md` maks. 24 KB per file dan total aturan always-on maks. 20.000 token — file ini ±7 KB, aman.
- Kalau mau aktif selalu (bukan model_decision), ubah `trigger:` di frontmatter jadi `always_on`.
