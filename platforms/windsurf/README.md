# Windsurf / Devin Desktop

Catatan: Windsurf di-rebrand jadi **Devin Desktop** (Juni 2026). Format aturan terbaru tetap
dibaca di versi lama.

## Pasang

```bash
./install.sh windsurf          # per-proyek (direkomendasikan)
./install.sh windsurf --global # global (pointer — lihat catatan bawah)
```

Hasil per-proyek:

```
<folder-proyek>/
├── .devin/rules/kartun-3d.md   ← aturan penuh, trigger: model_decision
└── template/                   ← copy dari paket ini
```

- `.devin/rules/` adalah lokasi **preferensi**; `.windsurf/rules/*.md` masih dibaca sebagai
  fallback untuk versi lama. `trigger: model_decision` bikin aturan ini cuma dimuat saat
  task-nya relevan (hemat token).
- **Global** (`~/.codeium/windsurf/memories/global_rules.md`) dibatasi **6.000 karakter**,
  sedangkan skill ini ±7 KB — jadi instal global cuma menaruh pointer. Materi penuh pasang
  per-proyek.

## Pakai

Buka Windsurf/Devin di folder proyek, lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Windsurf bisa menjalankan Node.js/Remotion → alur lengkap sampai `_final.mp4`.
