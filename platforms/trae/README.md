# Trae (TraeCode)

Aturan proyek untuk IDE Trae (`.trae/rules/`).

```bash
./install.sh trae
```

Hasilnya:

- `<proyek>/.trae/rules/kartun-3d.md` — rule proyek (selalu aktif)
- `<proyek>/template/` — engine Remotion (kalau belum ada)

## Atur cara aktifnya

Buka **Settings → Rules & Memories**. Rule `kartun-3d` terdaftar; mode default selalu aktif
(`alwaysApply: true`). Ubah ke **Apply manually** kalau mau dipanggil saat perlu, atau
pakai subfolder `.trae/rules/` untuk rule per modul.

## Catatan

- Trae membaca `.trae/rules/` **rekursif sampai 3 level**; rule di subfolder aktif hanya
  saat file di folder itu dibaca/disebut.
- `AGENTS.md` juga dibaca Trae — jangan pasang dua-duanya kalau tidak perlu.
- Template render disalin ke folder proyek.
