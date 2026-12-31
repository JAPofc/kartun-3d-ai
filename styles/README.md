# Katalog gaya (71)

`catalog.json` adalah daftar 71 gaya yang direncanakan, dalam satu format.
Validasi: `python3 scripts/validate_styles.py` (juga dijalankan oleh `scripts/selftest.sh`).

## Sumber dan cara adaptasi

47 gaya baru di katalog ini merupakan adaptasi katalog dari katalog gaya eksternal
berlisensi MIT (66 gaya sumber; atribusi lisensi ada di `THIRD-PARTY-NOTICES.md`): palet
diambil dari `pack.json` sumber, sedangkan `nama`, `id`, `kamera`, dan `ringkas` ditulis
ulang dalam bahasa Indonesia mengikuti format katalog kartun. Tidak ada kode, `story.js`,
atau gambar dari sumber yang disalin — cakupan penggabungan ini adalah katalog saja;
renderer Remotion per gaya menyusul.

**Dedup:** tidak semua style sumber jadi entri baru. 19 style sumber sudah terwakili
oleh 24 gaya asli katalog kartun, jadi katalog tidak dobel-dobel. Totalnya tetap lengkap:
**66 style sumber terwakili** (47 entri baru + 19 pemetaan dedup) di samping 24 gaya asli.
Tabel pemetaan lengkapnya ada di bawah.

Dua keluarga baru sengaja memakai nama katalog kartun (bahasa Indonesia), bukan nama
keluarga sumbernya: `datar-dan-stiker` dan `permainan-dan-retro`. Nama yang memakai
merek dagang juga diganti nama generik (mis. `balok-mainan`, `avatar-blok`).

## Keluarga (8)

| Keluarga katalog ini | Dari keluarga sumber | Jumlah gaya | Siap render sekarang |
|---|---|---:|---:|
| `kartun` | — (asli; `cartoon-3d` reel terwakili di sini) | 6 | 6 |
| `kertas-dan-cetak` | `paper-and-print` | 10 | 5 |
| `3d-dan-sinematik` | `3d-and-cinematic` | 14 | 0 |
| `grafik-dan-data` | `data-and-charts` | 9 | 0 |
| `datar-dan-stiker` | `flat-and-sticker` | 9 | 0 |
| `permainan-dan-retro` | `game-and-retro` | 8 | 0 |
| `ui-dan-tipografi` | `ui-type-abstract` | 10 | 0 |
| `piksel-dan-ascii` | `pixel-dot-ascii` | 5 | 0 |
| **Total** | | **71** | **11** |

## Kolom

| Kolom | Arti |
|---|---|
| `id` | slug unik, dipakai sebagai nama folder dan nama preset nanti |
| `keluarga` | salah satu dari 8 keluarga (kartun, kertas-dan-cetak, 3d-dan-sinematik, grafik-dan-data, datar-dan-stiker, permainan-dan-retro, ui-dan-tipografi, piksel-dan-ascii) |
| `mesin` | `kartun-3d` = preset di engine kartun; `kertas` = renderer kertas-dan-cetak (`PAPER-<id>`); `baru` = butuh renderer baru |
| `grade` | preset warna: `day`, `golden`, atau `custom` (palet tersendiri) |
| `garis` | ketebalan garis tinta, 0 = tanpa garis |
| `tekstur` | intensitas butir/tekstur, 0 = bersih |
| `palet` | 3 warna hex: utama, aksen, latar |
| `kamera` | gaya gerak kamera atau objek |

## Status saat ini

- **6 gaya kartun** (`mesin: kartun-3d`) bisa dibuat sebagai preset di engine yang sudah ada.
- **5 gaya kertas-dan-cetak** (`mesin: kertas`) punya renderer sendiri di `template/src/paper/PaperScene.tsx`
  (komposisi `PAPER-<id>`). Lihat pratinjau di bawah.
- **60 gaya lain** (`mesin: baru`: 13 gaya asli + 47 gaya adaptasi katalog eksternal) butuh renderer baru. Tiap keluarga butuh pekerjaan sendiri. Contoh: kertas
  perlu lapisan bayangan dan potongan, grafik perlu pembacaan data, piksel perlu sprite.

## Yang belum ada

- Gambar contoh (still) untuk 60 gaya yang menunggu renderer baru, termasuk 47 gaya adaptasi katalog eksternal. Enam gaya kartun dan lima gaya kertas sudah punya pratinjau (lihat bawah).
- Video contoh 24 detik. Menunggu mesin render yang lebih kuat (lihat `FAILURES.md`).

## Pemetaan style sumber → katalog ini (66 style)

| Style sumber | Gaya katalog ini | Keterangan |
|---|---|---|
| `ascii-art` | `ascii-kode` | dedup — sudah ada di katalog kartun |
| `audio-viz` | `visual-audio` | baru — `mesin: baru` |
| `aurora-glass` | `kaca-aurora` | dedup — sudah ada di katalog kartun |
| `bar-race` | `peringkat-batang` | dedup — sudah ada di katalog kartun |
| `bauhaus-beat` | `bauhaus-ritmik` | baru — `mesin: baru` |
| `billboard-2-5d` | `billboard-2-5d` | baru — `mesin: baru` |
| `blueprint` | `blueprint` | dedup — sama persis, sudah ada |
| `boil-line` | `garis-mendidih` | baru — `mesin: baru` |
| `cartoon-3d` | `kartun-*` | dedup — terwakili keluarga kartun (6 preset `LOOKS` di engine) |
| `cartoon-explainer` | `kartun-penjelas` | baru — `mesin: baru` |
| `case-file-moody` | `berkas-kasus-suram` | baru — `mesin: baru` |
| `chalkboard` | `papan-tulis` | dedup — sudah ada di katalog kartun |
| `city-night-glow` | `kota-malam-bercahaya` | baru — `mesin: baru` |
| `claymation` | `claymation` | dedup — sudah ada di katalog kartun |
| `code-live-split` | `split-kode-live` | baru — `mesin: baru` |
| `collage-annotated` | `kolase-majalah` | dedup — terwakili kolase-majalah; aspek anotasi detector belum terpisah |
| `crt-matrix` | `crt-matrix-hijau` | baru — `mesin: baru` |
| `cut-paper` | `potongan-kertas` | dedup — sudah ada di katalog kartun |
| `cutaway-xray` | `potongan-xray` | baru — `mesin: baru` |
| `cyber-hud` | `hud-siber` | dedup — sudah ada di katalog kartun |
| `data-3d` | `data-3d` | baru — `mesin: baru` |
| `dot-matrix-art` | `seni-dot-matrix` | baru — `mesin: baru` |
| `flat-vector` | `vektor-datar` | baru — `mesin: baru` |
| `game-story-shorts` | `shorts-game-voxel` | baru — `mesin: baru` |
| `glitch-cut` | `potongan-glitch` | baru — `mesin: baru` |
| `glossy-space` | `angkasa-mengkilap` | baru — `mesin: baru` |
| `glow-particles` | `partikel-bercahaya` | baru — `mesin: baru` |
| `hero-object-doc` | `objek-utama` | baru — `mesin: baru` |
| `ink-zine` | `zine-riso` | dedup — sudah ada di katalog kartun |
| `isometric-2-5d` | `isometrik-2-5d` | baru — `mesin: baru` |
| `kinetic-black` | `teks-kinetik-hitam` | dedup — sudah ada di katalog kartun |
| `kinetic-quote` | `kutipan-kinetik` | baru — `mesin: baru` |
| `landing-replay` | `putar-ulang-kejadian` | baru — `mesin: baru` |
| `lego-brick` | `balok-mainan` | baru — `mesin: baru` |
| `liminal-horror` | `ruang-liminal` | baru — `mesin: baru` |
| `line-graph` | `garis-grafik` | dedup — sudah ada di katalog kartun |
| `liquid-motion` | `gerak-cair` | baru — `mesin: baru` |
| `logo-reveal` | `ungkap-logo` | baru — `mesin: baru` |
| `low-poly-city` | `kota-low-poly` | baru — `mesin: baru` |
| `map-route` | `peta-rute` | dedup — sudah ada di katalog kartun |
| `math-manim` | `kuliah-matematika` | baru — `mesin: baru` |
| `miniature-room` | `diorama-miniatur` | dedup — sudah ada di katalog kartun |
| `paper-relief-map` | `peta-relief-kertas` | baru — `mesin: baru` |
| `pixel-16bit` | `piksel-16bit` | dedup — sudah ada di katalog kartun |
| `pixel-diorama` | `diorama-piksel` | baru — `mesin: baru` |
| `pixel-science-3d` | `sains-piksel-3d` | baru — `mesin: baru` |
| `probability-physics` | `probabilitas-fisika` | baru — `mesin: baru` |
| `process-3d-host` | `proses-host-3d` | baru — `mesin: baru` |
| `product-spin` | `produk-putar` | dedup — sudah ada di katalog kartun |
| `ps1-lowpoly` | `low-poly-ps1` | dedup — sudah ada di katalog kartun |
| `ps2-y2k` | `ps2-y2k` | baru — `mesin: baru` |
| `retro-collage` | `kolase-retro` | baru — `mesin: baru` |
| `roblox-blocky` | `avatar-blok` | baru — `mesin: baru` |
| `shape-morph` | `bentuk-berubah` | baru — `mesin: baru` |
| `single-line-art` | `seni-satu-garis` | baru — `mesin: baru` |
| `stat-reveal` | `ungkap-statistik` | baru — `mesin: baru` |
| `sticker-explainer` | `stiker-penjelas` | baru — `mesin: baru` |
| `stickman` | `manusia-tongkat` | baru — `mesin: baru` |
| `synthwave-vhs` | `synthwave-vhs` | baru — `mesin: baru` |
| `terrain-flyover` | `lintas-terrain` | baru — `mesin: baru` |
| `timeline-rail` | `linimasa` | dedup — sudah ada di katalog kartun |
| `tool-reel-host` | `reel-alat-host` | baru — `mesin: baru` |
| `ui-launch` | `peluncuran-ui` | baru — `mesin: baru` |
| `variety-captions` | `caption-ragam` | baru — `mesin: baru` |
| `versus` | `versus` | baru — `mesin: baru` |
| `vox-editorial` | `editorial-kolase` | baru — `mesin: baru` |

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
