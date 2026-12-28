# Katalog gaya (24)

`catalog.json` adalah daftar 24 gaya yang direncanakan, dalam satu format.
Validasi: `python3 scripts/validate_styles.py` (juga dijalankan oleh `scripts/selftest.sh`).

## Kolom

| Kolom | Arti |
|---|---|
| `id` | slug unik, dipakai sebagai nama folder dan nama preset nanti |
| `keluarga` | salah satu dari 6 keluarga (kartun, kertas-dan-cetak, 3d-dan-sinematik, grafik-dan-data, ui-dan-tipografi, piksel-dan-ascii) |
| `mesin` | `kartun-3d` = bisa dibuat sebagai preset di engine yang sudah ada; `baru` = butuh renderer baru |
| `grade` | preset warna: `day`, `golden`, atau `custom` (palet tersendiri) |
| `garis` | ketebalan garis tinta, 0 = tanpa garis |
| `tekstur` | intensitas butir/tekstur, 0 = bersih |
| `palet` | 3 warna hex: utama, aksen, latar |
| `kamera` | gaya gerak kamera atau objek |

## Status saat ini

- **6 gaya kartun** (`mesin: kartun-3d`) bisa dibuat sebagai preset di engine yang sudah ada.
- **18 gaya lain** butuh renderer baru. Tiap keluarga butuh pekerjaan sendiri. Contoh: kertas
  perlu lapisan bayangan dan potongan, grafik perlu pembacaan data, piksel perlu sprite.

## Yang belum ada

- Gambar contoh (still) untuk tiap gaya. Dibuat setelah preset kartun selesai.
- Video contoh 24 detik. Menunggu mesin render yang lebih kuat (lihat `FAILURES.md`).
