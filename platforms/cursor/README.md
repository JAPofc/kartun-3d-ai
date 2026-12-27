# Cursor

## Pasang (format `.cursor/rules`, direkomendasikan)

```bash
./install.sh cursor
```

Hasilnya: `.cursor/rules/kartun-3d.mdc` di root proyek. Rule ini non-aktif default,
aktif otomatis saat kamu membuka file di `src/cartoon/**`, `src/shorts/**`, atau `template/**`
(bisa juga di-`@` mention manual).

## Alternatif: `.cursorrules` (lama)

Cursor masih membaca `.cursorrules` di root proyek, tapi format ini sudah ditinggalkan.
Isinya sama dengan `kartun-3d.mdc` — salin saja isinya ke `.cursorrules` kalau mau.

## Pakai

Buka Cursor di folder proyek, lalu ketik:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Cursor bisa menjalankan Node.js/Remotion → alur lengkap sampai `_final.mp4`.
