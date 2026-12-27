# Cline & Roo Code

Keduanya butuh file markdown biasa (tanpa frontmatter).

## Cline

```bash
./install.sh cline     # -> .clinerules di root proyek
```

Cline juga mendukung mode folder `.clinerules/` (semua file `.md`/`.txt` digabung) dan
membaca `AGENTS.md`, `.cursorrules`, `.windsurfrules` — jadi kalau proyekmu sudah punya
salah satu, file ini bisa disatukan ke situ.

## Roo Code

```bash
./install.sh roo       # -> .roo/rules/kartun-3d.md
```

Roo membaca `.roo/rules/*.md` (semua mode) dan `.roo/rules-{mode}/` (mode tertentu,
mis. `.roo/rules-code/`). Taruh filenya di `.roo/rules/`.

> Status: Roo Code pernah mengumumkan penghentian/migrasi ke Cline. Cek status terkininya;
> kalau sudah tidak dipakai, pakai jalur Cline saja.

## Pakai

Buka Cline/Roo di folder proyek, lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Keduanya bisa menjalankan Node.js/Remotion → alur lengkap sampai `_final.mp4`.
