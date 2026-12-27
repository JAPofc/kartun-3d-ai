# Aider

Aider memakai file `CONVENTIONS.md` (markdown bebas, dibaca sebagai read-only) + daftar `read`
di `.aider.conf.yml`.

## Pasang

```bash
./install.sh aider
```

Hasilnya:

```
<folder-proyek>/
├── CONVENTIONS.md      ← aturan gaya + alur kerja
├── .aider.conf.yml     ← berisi: read: [CONVENTIONS.md]
└── template/           ← copy dari paket ini
```

Kalau `.aider.conf.yml` sudah ada, installer cuma mengingatkan untuk menambahkan
`read: [CONVENTIONS.md]` — tidak menimpa file kamu.

## Pakai

```bash
aider            # di folder proyek, CONVENTIONS.md otomatis terbaca
```

Lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Aider bisa menjalankan shell command (npm/Remotion) → alur lengkap sampai `_final.mp4`.

## Alternatif

Muat manual di sesi mana saja: `/read CONVENTIONS.md` atau `aider --read CONVENTIONS.md`.
