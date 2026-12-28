# Katalog gaya (24)

`catalog.json` adalah daftar 24 gaya yang direncanakan, dalam satu format.
Validasi: `python3 scripts/validate_styles.py` (juga dijalankan oleh `scripts/selftest.sh`).

## Kolom

| Kolom | Arti |
|---|---|
| `id` | slug unik, dipakai sebagai nama folder dan nama preset nanti |
| `keluarga` | salah satu dari 6 keluarga (kartun, kertas-dan-cetak, 3d-dan-sinematik, grafik-dan-data, ui-dan-tipografi, piksel-dan-ascii) |
| `mesin` | `kartun-3d` = preset di engine kartun; `kertas` = renderer kertas-dan-cetak (`PAPER-<id>`); `baru` = butuh renderer baru |
| `grade` | preset warna: `day`, `golden`, atau `custom` (palet tersendiri) |
| `garis` | ketebalan garis tinta, 0 = tanpa garis |
| `tekstur` | intensitas butir/tekstur, 0 = bersih |
| `palet` | 3 warna hex: utama, aksen, latar |
| `kamera` | gaya gerak kamera atau objek |

## Status saat ini

- **6 gaya kartun** (`mesin: kartun-3d`) bisa dibuat sebagai preset di engine yang sudah ada.
- **5 gaya kertas-dan-cetak** (`mesin: baru`) punya renderer sendiri di `template/src/paper/PaperScene.tsx`
  (komposisi `PAPER-<id>`). Lihat pratinjau di bawah.
- **13 gaya lain** (`mesin: baru`) butuh renderer baru. Tiap keluarga butuh pekerjaan sendiri. Contoh: kertas
  perlu lapisan bayangan dan potongan, grafik perlu pembacaan data, piksel perlu sprite.

## Yang belum ada

- Gambar contoh (still) untuk 13 gaya non-kartun lain. Enam gaya kartun dan lima gaya kertas sudah punya pratinjau (lihat bawah).
- Video contoh 24 detik. Menunggu mesin render yang lebih kuat (lihat `FAILURES.md`).

## Pratinjau gaya kartun (K1, frame 150, skala 0,5)

Gambar ada di `template/snapshots/styles/`. Dibuat dengan `npx remotion still src/index.tsx LOOK-<id>`.

| Gaya | Hasil yang terlihat | Catatan |
|---|---|---|
| kartun-siang | tampak sebagai siang cerah | acuan |
| kartun-senja | lebih hangat, jingga | berhasil |
| kartun-pastel | lebih pucat, kontras rendah | berhasil |
| kartun-neon-malam | malam indigo, sudah terbaca | langit malam diisi lewat `scene.background`. Blur lensa juga ada di baseline K1, jadi itu karakter engine, bukan bug malam |
| kartun-retro-70 | mirip siang, sedikit lebih hangat | perbedaan kecil |
| kartun-komik-cetak | mirip siang, lebih jenuh, grain kasar | garis tebal & halftone belum terlihat jelas, meski ink dan grain sudah terhubung |

Perbaikan yang masih terbuka: garis komik-cetak yang belum tegas (karakter engine, belum ada perbaikan lanjutan).

## Pratinjau gaya kertas-dan-cetak (`PAPER-<id>`, frame 75, skala 0,5)

Gambar ada di `template/snapshots/styles/paper-<id>.png`. Satu adegan SVG yang sama untuk kelima gaya.

| Gaya | Cara gambar | Catatan |
|---|---|---|
| potongan-kertas | isi rata, bayangan jatuh, tekstur kertas | berhasil |
| kolase-majalah | tempelan putih miring, pita judul | berhasil |
| blueprint | garis putih tergambar, latar grid biru | berhasil |
| papan-tulis | garis kapur (displacement) di latar hijau tua | berhasil, tepi kapur masih lembut |
| zine-riso | dua warna, halftone, salah register | berhasil |

Belum ada: video kertas, uji di perangkat lain (font serif dan mono bergantung pada sistem).
