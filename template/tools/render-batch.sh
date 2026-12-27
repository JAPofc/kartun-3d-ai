#!/usr/bin/env bash
# Render beberapa komposisi berurutan lalu jalankan finish (−14 LUFS + cek frame beku).
#
#   bash tools/render-batch.sh K1 K2 K3
#   CONCURRENCY=1 bash tools/render-batch.sh K1      # sandbox/PC lemah
#   FRAMES=0-89 bash tools/render-batch.sh K1        # uji cepat: 3 detik pertama
#   SCALE=0.5 CONCURRENCY=1 bash tools/render-batch.sh K1   # RAM ≤ 2 GB (540x960)
#
# Satu gagal tidak menghentikan yang lain; ringkasan + exit code di akhir.
set -uo pipefail

if [ $# -lt 1 ]; then echo "pakai: bash tools/render-batch.sh <ID> [ID...]"; exit 1; fi
[ -f src/index.tsx ] || { echo "error: jalankan dari root template (src/index.tsx tidak ada)"; exit 1; }

CONC="${CONCURRENCY:-2}"
# Timeout per frame (ms). Default Remotion 30 detik terlalu pendek di sandbox/PC lemah.
TMO="${TIMEOUT_MS:-120000}"
# FRAMES opsional, mis. FRAMES=0-89 untuk uji cepat pipeline (render sebagian).
FR=""; [ -n "${FRAMES:-}" ] && FR="--frames=$FRAMES"
# SCALE opsional (mis. 0.5) untuk mesin RAM kecil; 1 = 1080x1920 penuh (butuh RAM besar).
SC=""; [ -n "${SCALE:-}" ] && SC="--scale=$SCALE"
mkdir -p out logs
ok=(); bad=()
for ID in "$@"; do
  LOG="logs/render-$ID.log"
  echo "== $ID (concurrency=$CONC) =="
  if npx remotion render src/index.tsx "$ID" "out/$ID.mp4" --concurrency="$CONC" --timeout="$TMO" $FR $SC >"$LOG" 2>&1 \
     && node tools/finish.mjs "out/$ID.mp4" >>"$LOG" 2>&1; then
    echo "   ✅ out/$ID.mp4 (mentah) → out/${ID}_final.mp4 (−14 LUFS, siap unggah)"; ok+=("$ID")
  else
    echo "   ❌ gagal — lihat $LOG"; bad+=("$ID")
  fi
done

echo
echo "RINGKASAN: ${#ok[@]} berhasil, ${#bad[@]} gagal"
[ ${#ok[@]} -gt 0 ] && echo "  berhasil: ${ok[*]}"
[ ${#bad[@]} -gt 0 ] && echo "  gagal   : ${bad[*]}"
[ ${#bad[@]} -eq 0 ]
