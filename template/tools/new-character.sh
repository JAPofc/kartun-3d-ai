#!/usr/bin/env bash
# Bikin kartu karakter tetap: characters/<nama>.md (acuan konsistensi lintas cerita).
#
#   bash tools/new-character.sh kucing-stubbs "Kucing oranye, topi kulit, suara serak"
#
# Jalankan dari root template (folder yang berisi src/ dan tools/).
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "pakai: bash tools/new-character.sh <nama-slug> [\"deskripsi singkat\"]"
  echo "contoh: bash tools/new-character.sh kucing-stubbs \"Kucing oranye, topi kulit\""
  exit 1
fi

NAMA="$1"; DESK="${2:-}"
if ! [[ "$NAMA" =~ ^[a-z0-9][a-z0-9-]{0,47}$ ]]; then
  echo "error: nama harus huruf kecil/angka/tanda-hubung, mis. kucing-stubbs"; exit 1
fi
[ -f src/index.tsx ] || { echo "error: jalankan dari root template (src/index.tsx tidak ada)"; exit 1; }

mkdir -p characters
FILE="characters/$NAMA.md"
if [ -e "$FILE" ]; then echo "error: $FILE sudah ada"; exit 1; fi

cat > "$FILE" <<EOT
# Karakter · $NAMA

## Identitas
- Nama tampil: $NAMA
- Deskripsi: ${DESK:-<!-- siluet, warna dominan, ciri khas dalam satu kalimat -->}
- Peran di cerita: <!-- pelaku utama / pendukung / figuran -->

## Desain visual (kunci konsistensi)
- Bentuk badan / proporsi: <!-- mis. kepala besar, badan bulat, 3 jari -->
- Warna utama (hex): <!-- mis. #E8862A -->
- Aksesori tetap: <!-- topi, kacamata, dasi, dst. -->
- Ekspresi default: <!-- mis. mata sipit, senyum miring -->

## Suara & gerak
- Gaya bicara: <!-- mis. serak, cepat, formal lucu -->
- Ciri gerak: <!-- mis. melompat kecil saat kaget -->
- Ketukan SFX: <!-- boing / rattle / thump, dsb. -->

## Larangan
- <!-- mis. jangan pernah tersenyum lebar di adegan kalah -->

## Riwayat tampil
| ID cerita | Peran | Catatan |
|-----------|-------|---------|
EOT

echo "OK: $FILE"
echo "Lengkapi bagian Desain visual sebelum dipakai di shots/<ID>.md."
