# Katalog gaya (71)

`catalog.json` adalah daftar 71 gaya yang direncanakan, dalam satu format.
Validasi: `python3 scripts/validate_styles.py` (juga dijalankan oleh `scripts/selftest.sh`).

## Sumber dan cara adaptasi

47 gaya baru di katalog ini merupakan adaptasi katalog dari katalog gaya eksternal
berlisensi MIT (66 gaya sumber): palet
diambil dari `pack.json` sumber, sedangkan `nama`, `id`, `kamera`, dan `ringkas` ditulis
ulang dalam bahasa Indonesia mengikuti format katalog kartun. Tidak ada kode, `story.js`,
atau gambar dari sumber yang disalin — palet, nama, dan deskripsi ditulis ulang. Renderer
Remotion-nya kini ada di repo ini: 5 gaya kertas baru memakai `PaperScene` (`PAPER-<id>`),
55 gaya lainnya memakai renderer demo galeri `STYLE-<id>` (adegan SVG 5 detik).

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
| `kertas-dan-cetak` | `paper-and-print` | 10 | 10 |
| `3d-dan-sinematik` | `3d-and-cinematic` | 14 | 14 |
| `grafik-dan-data` | `data-and-charts` | 9 | 9 |
| `datar-dan-stiker` | `flat-and-sticker` | 9 | 9 |
| `permainan-dan-retro` | `game-and-retro` | 8 | 8 |
| `ui-dan-tipografi` | `ui-type-abstract` | 10 | 10 |
| `piksel-dan-ascii` | `pixel-dot-ascii` | 5 | 5 |
| **Total** | | **71** | **71** |

## Kolom

| Kolom | Arti |
|---|---|
| `id` | slug unik, dipakai sebagai nama folder dan nama preset nanti |
| `keluarga` | salah satu dari 8 keluarga (kartun, kertas-dan-cetak, 3d-dan-sinematik, grafik-dan-data, datar-dan-stiker, permainan-dan-retro, ui-dan-tipografi, piksel-dan-ascii) |
| `mesin` | `kartun-3d` = preset di engine kartun (dipakai di cerita K1); `kertas` = renderer kertas-dan-cetak (`PAPER-<id>`); `galeri` = renderer demo `STYLE-<id>` (adegan 5 detik, bukan cerita penuh) |
| `grade` | preset warna: `day`, `golden`, atau `custom` (palet tersendiri) |
| `garis` | ketebalan garis tinta, 0 = tanpa garis |
| `tekstur` | intensitas butir/tekstur, 0 = bersih |
| `palet` | 3 warna hex: utama, aksen, latar |
| `kamera` | gaya gerak kamera atau objek |

## Status saat ini

- **6 gaya kartun** (`mesin: kartun-3d`) bisa dibuat sebagai preset di engine yang sudah ada.
- **10 gaya kertas-dan-cetak** (`mesin: kertas`) punya renderer sendiri di `template/src/paper/PaperScene.tsx`
  (komposisi `PAPER-<id>`). Lihat pratinjau di bawah.
- **55 gaya galeri** (`mesin: galeri`) punya renderer demo sendiri di `template/src/styles/`
  (komposisi `STYLE-<id>`, adegan SVG 5 detik per gaya — palet, garis, dan tekstur mengikuti
  katalog). Ini renderer *preview demo* untuk melihat tampilan gayanya, **belum** renderer
  cerita penuh per gaya. Untuk video cerita dalam gaya galeri, pakai entri katalognya
  sebagai resep tampilan lalu bangun adegan ceritanya di gaya itu.

## Galeri pratinjau (71 gaya)

Hasil sweep render semua komposisi baru (frame 75, skala 0,5) plus K1–K3 (frame 150).
Still mentah per gaya tersimpan di `template/out/sweep/` (tidak masuk git; dibangun ulang
dengan langkah di kepala `scripts/make_gallery.py`, lalu `python3 scripts/make_gallery.py`).

### `kartun` — K1 · K2 · K3

![Galeri kartun](gallery/kartun.jpg)

### `kertas-dan-cetak` — 10 gaya (`PAPER-<id>`)

![Galeri kertas-dan-cetak](gallery/kertas-dan-cetak.jpg)

### `3d-dan-sinematik` — 14 gaya

![Galeri 3d-dan-sinematik](gallery/3d-dan-sinematik.jpg)

### `grafik-dan-data` — 9 gaya

![Galeri grafik-dan-data](gallery/grafik-dan-data.jpg)

### `datar-dan-stiker` — 9 gaya

![Galeri datar-dan-stiker](gallery/datar-dan-stiker.jpg)

### `permainan-dan-retro` — 8 gaya

![Galeri permainan-dan-retro](gallery/permainan-dan-retro.jpg)

### `ui-dan-tipografi` — 10 gaya

![Galeri ui-dan-tipografi](gallery/ui-dan-tipografi.jpg)

### `piksel-dan-ascii` — 5 gaya

![Galeri piksel-dan-ascii](gallery/piksel-dan-ascii.jpg)

Catatan: still `STYLE-<id>` adalah frame tengah adegan demo 5 detik — teks yang sedang
diketik (mis. `split-kode-live`) atau kata yang sedang masuk (`kutipan-kinetik`) bisa
terlihat setengah jadi di frame ini; itu status animasinya, bukan bug.

## Panduan memilih gaya

| Kebutuhan konten | Pilihan gaya | Wujud renderer |
|---|---|---|
| Cerita karakter (narasi Seri Emu dsb.) | keluarga `kartun` (K1/K2/K3, preset `LOOK-<id>`) | cerita penuh (`kartun-3d`) |
| Cerita kertas: sejarah, komik, editorial | `potongan-kertas`, `kolase-majalah`, `blueprint`, `papan-tulis`, `zine-riso`, `garis-mendidih`, `peta-relief-kertas`, `kolase-retro`, `seni-satu-garis`, `editorial-kolase` | cerita penuh (`PAPER-<id>`) |
| Edukasi / sains ringan | `kartun-penjelas`, `probabilitas-fisika`, `kuliah-matematika`, `potongan-xray` | demo galeri (`STYLE-<id>`) |
| Data, statistik, chart | `ungkap-statistik`, `peringkat-batang`, `garis-grafik`, `data-3d`, `versus` | demo galeri |
| Sejarah: linimasa & rute | `linimasa`, `peta-rute`, `peta-relief-kertas` | demo galeri / penuh (kertas) |
| Kutipan & teks kinetik | `teks-kinetik-hitam`, `kutipan-kinetik`, `caption-ragam` | demo galeri |
| Game, piksel, retro | `piksel-16bit`, `shorts-game-voxel`, `diorama-piksel`, `crt-matrix-hijau`, `synthwave-vhs`, `ps2-y2k`, `low-poly-ps1` | demo galeri |
| Produk, logo, objek | `produk-putar`, `ungkap-logo`, `objek-utama` | demo galeri |
| Coding & peluncuran UI | `split-kode-live`, `peluncuran-ui`, `hud-siber` | demo galeri |
| Musik & audio | `visual-audio` | demo galeri |
| Animasi abstrak / transisi | `gerak-cair`, `bentuk-berubah`, `partikel-bercahaya`, `potongan-glitch`, `bauhaus-ritmik` | demo galeri |

"Demo galeri" = adegan 5 detik untuk menilai tampilan gayanya. Untuk cerita penuh dalam
gaya galeri, bangun adegannya sendiri mengikuti entri katalognya (lihat `SKILL.md`).

Kandidat untuk diangkat jadi renderer cerita penuh berikutnya (dari tampilan galerinya):
`kartun-penjelas` (edu), `linimasa`/`peta-rute` (sejarah), dan `synthwave-vhs` (retro).

## Yang belum ada

- Gambar contoh: lembar galeri 71 gaya sudah disimpan di `styles/gallery/` (lihat bagian Galeri di atas); still mentahnya di `template/out/sweep/` tidak masuk git dan bisa dibangun ulang dengan `scripts/make_gallery.py`.
- Video contoh 24 detik. Menunggu mesin render yang lebih kuat (lihat `FAILURES.md`).

## Pemetaan style sumber → katalog ini (66 style)

| Style sumber | Gaya katalog ini | Keterangan |
|---|---|---|
| `ascii-art` | `ascii-kode` | dedup — sudah ada di katalog kartun |
| `audio-viz` | `visual-audio` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `aurora-glass` | `kaca-aurora` | dedup — sudah ada di katalog kartun |
| `bar-race` | `peringkat-batang` | dedup — sudah ada di katalog kartun |
| `bauhaus-beat` | `bauhaus-ritmik` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `billboard-2-5d` | `billboard-2-5d` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `blueprint` | `blueprint` | dedup — sama persis, sudah ada |
| `boil-line` | `garis-mendidih` | baru — `mesin: kertas` (`PAPER-<id>`) |
| `cartoon-3d` | `kartun-*` | dedup — terwakili keluarga kartun (6 preset `LOOKS` di engine) |
| `cartoon-explainer` | `kartun-penjelas` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `case-file-moody` | `berkas-kasus-suram` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `chalkboard` | `papan-tulis` | dedup — sudah ada di katalog kartun |
| `city-night-glow` | `kota-malam-bercahaya` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `claymation` | `claymation` | dedup — sudah ada di katalog kartun |
| `code-live-split` | `split-kode-live` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `collage-annotated` | `kolase-majalah` | dedup — terwakili kolase-majalah; aspek anotasi detector belum terpisah |
| `crt-matrix` | `crt-matrix-hijau` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `cut-paper` | `potongan-kertas` | dedup — sudah ada di katalog kartun |
| `cutaway-xray` | `potongan-xray` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `cyber-hud` | `hud-siber` | dedup — sudah ada di katalog kartun |
| `data-3d` | `data-3d` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `dot-matrix-art` | `seni-dot-matrix` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `flat-vector` | `vektor-datar` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `game-story-shorts` | `shorts-game-voxel` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `glitch-cut` | `potongan-glitch` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `glossy-space` | `angkasa-mengkilap` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `glow-particles` | `partikel-bercahaya` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `hero-object-doc` | `objek-utama` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `ink-zine` | `zine-riso` | dedup — sudah ada di katalog kartun |
| `isometric-2-5d` | `isometrik-2-5d` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `kinetic-black` | `teks-kinetik-hitam` | dedup — sudah ada di katalog kartun |
| `kinetic-quote` | `kutipan-kinetik` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `landing-replay` | `putar-ulang-kejadian` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `lego-brick` | `balok-mainan` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `liminal-horror` | `ruang-liminal` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `line-graph` | `garis-grafik` | dedup — sudah ada di katalog kartun |
| `liquid-motion` | `gerak-cair` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `logo-reveal` | `ungkap-logo` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `low-poly-city` | `kota-low-poly` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `map-route` | `peta-rute` | dedup — sudah ada di katalog kartun |
| `math-manim` | `kuliah-matematika` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `miniature-room` | `diorama-miniatur` | dedup — sudah ada di katalog kartun |
| `paper-relief-map` | `peta-relief-kertas` | baru — `mesin: kertas` (`PAPER-<id>`) |
| `pixel-16bit` | `piksel-16bit` | dedup — sudah ada di katalog kartun |
| `pixel-diorama` | `diorama-piksel` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `pixel-science-3d` | `sains-piksel-3d` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `probability-physics` | `probabilitas-fisika` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `process-3d-host` | `proses-host-3d` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `product-spin` | `produk-putar` | dedup — sudah ada di katalog kartun |
| `ps1-lowpoly` | `low-poly-ps1` | dedup — sudah ada di katalog kartun |
| `ps2-y2k` | `ps2-y2k` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `retro-collage` | `kolase-retro` | baru — `mesin: kertas` (`PAPER-<id>`) |
| `roblox-blocky` | `avatar-blok` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `shape-morph` | `bentuk-berubah` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `single-line-art` | `seni-satu-garis` | baru — `mesin: kertas` (`PAPER-<id>`) |
| `stat-reveal` | `ungkap-statistik` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `sticker-explainer` | `stiker-penjelas` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `stickman` | `manusia-tongkat` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `synthwave-vhs` | `synthwave-vhs` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `terrain-flyover` | `lintas-terrain` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `timeline-rail` | `linimasa` | dedup — sudah ada di katalog kartun |
| `tool-reel-host` | `reel-alat-host` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `ui-launch` | `peluncuran-ui` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `variety-captions` | `caption-ragam` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `versus` | `versus` | baru — `mesin: galeri` (`STYLE-<id>`) |
| `vox-editorial` | `editorial-kolase` | baru — `mesin: kertas` (`PAPER-<id>`) |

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

Lima gaya kertas baru (`garis-mendidih`, `peta-relief-kertas`, `kolase-retro`, `seni-satu-garis`, `editorial-kolase`) memakai renderer `PaperScene` yang sama (`PAPER-<id>`); still kesepuluh gaya kertas ada di lembar galeri `kertas-dan-cetak` di atas.
