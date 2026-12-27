# JetBrains AI Assistant & Junie

Project Rules JetBrains untuk AI Assistant, plus `AGENTS.md` untuk Junie/Claude Agent.

```bash
./install.sh jetbrains
```

Hasilnya:

- `<proyek>/.aiassistant/rules/kartun-3d.md` — Project Rule AI Assistant
- `<proyek>/AGENTS.md` — untuk Junie & Claude Agent di IDE JetBrains
- `<proyek>/template/` — engine Remotion (kalau belum ada)

## Atur cara aktifnya

1. Buka **Settings → Tools → AI Assistant → Rules**; file `kartun-3d.md` muncul otomatis.
2. Pilih tipe rule:
   - **By model decision** — sebut "kartun 3D" / "video cerita kartun" supaya aktif.
   - **Always** — selalu aktif di semua sesi chat.
3. Untuk Junie/Claude Agent: `AGENTS.md` terbaca otomatis dari root proyek.

## Catatan

- Project Rules hanya memengaruhi AI Assistant chat — bukan Junie/Claude Agent.
- Template render disalin ke folder proyek.
