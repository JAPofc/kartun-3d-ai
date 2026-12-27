#!/usr/bin/env bash
# Bikin kerangka cerita baru: naskah/<ID>.md + shots/<ID>.md.
#
#   bash tools/new-story.sh V4 "Kucing Stubbs jadi wali kota di Alaska"
#
# Jalankan dari root proyek (folder yang berisi src/ dan public/).
set -euo pipefail

if [ $# -lt 2 ]; then
  echo "pakai: bash tools/new-story.sh <ID> \"<topik>\""
  echo "contoh: bash tools/new-story.sh V4 \"Kucing Stubbs jadi wali kota\""
  exit 1
fi

ID="$1"; TOPIK="$2"
[ -f src/index.tsx ] || { echo "error: jalankan dari root proyek (src/index.tsx tidak ada)"; exit 1; }

mkdir -p naskah shots

cat > "naskah/$ID.md" <<EOF
# $ID · $TOPIK

## Fakta
- Sumber: <!-- tautan / bahan acuan -->
- Tahun & tempat:
- Kenapa lucu:

## Naskah (75-90 kata, ±2,8 kata/detik)
<!-- hook 1 kalimat → setting → eskalasi 3 beat → puncak → "Untungnya…/Sayangnya…" → twist -->
<!-- tandai kata kunci timing, contoh: (0:04) "tiga ratus ekor" -->

## Catatan narasi
- Durasi target: 30-35 detik
- Dipercepat 1,07×? ya/tidak
- Musik: music_k1.mp3
EOF

cat > "shots/$ID.md" <<EOF
# $ID · Tabel shot

| # | detik | visual / aksi | teks overlay | audio |
|---|-------|---------------|--------------|-------|
| 1 | 0-3   | hook: tampilkan pelaku utama | judul | music_k1 |
| 2 | 3-6   | setting: tahun + tempat | tahun | - |
| 3 | 6-9   | beat 1 | - | - |
| 4 | 9-12  | beat 2 | - | boing |
| 5 | 12-15 | beat 3 (makin besar) | angka | - |
| 6 | 15-18 | puncak | - | rattle |
| 7 | 18-21 | gagal | - | thump |
| 8 | 21-24 | "Untungnya…" | - | - |
| 9 | 24-27 | "Sayangnya…" | - | - |
| 10 | 27-31 | twist + outro | nama channel | music_k1 |

## Aturan kamera
<!-- tiap shot wajib ada gerakan: push-in 0,15-0,35 %/frame, luncuran smootherstep, atau potongan -->
<!-- close-up cInf 12-16 · medium 8-12 · wide 0 -->
<!-- light: "golden" untuk penutup -->
EOF

echo "OK:"
echo "  naskah/$ID.md   (isi fakta + naskah)"
echo "  shots/$ID.md    (isi tabel shot)"
echo
echo "Langkah lanjut:"
echo "  1. Lengkapi naskah/$ID.md, tunjukkan ke user."
echo "  2. Narasi -> public/vo_k/$ID.mp3"
echo "  3. Isi tabel shot, lalu implementasi di src/cartoon/$ID.tsx"
echo "  4. Daftarkan <Composition id=\"$ID\" ...> di src/index.tsx"
echo "  5. Render: npx remotion render src/index.tsx $ID out/$ID.mp4 --concurrency=2"
echo "  6. Finish: node tools/finish.mjs out/$ID.mp4"
