#!/usr/bin/env python3
"""Deteksi regresi visual: bandingkan still hasil render dengan baseline.

  python3 scripts/visual_diff.py <folder_hasil> <folder_baseline>
  python3 scripts/visual_diff.py --update <folder_hasil> <folder_baseline>   # salin hasil jadi baseline

Aturan lulus per gambar (keduanya harus terpenuhi untuk LULUS):
  - rata-rata selisih kanal  <= MEAN_MAX   (toleransi antialias/GPU kecil)
  - piksel berbeda signifikan <= FRAC_MAX  (selisih kanal > PIX_TOL di salah satu kanal)
Ukuran beda = GAGAL. Baseline hilang = GAGAL (jalankan dengan --update sekali).
"""
import os, shutil, sys
from PIL import Image, ImageChops, ImageStat

MEAN_MAX = float(os.environ.get("VD_MEAN_MAX", "1.0"))
FRAC_MAX = float(os.environ.get("VD_FRAC_MAX", "0.005"))  # 0,5 %
PIX_TOL = int(os.environ.get("VD_PIX_TOL", "24"))

def compare(a_path, b_path):
    a = Image.open(a_path).convert("RGB")
    b = Image.open(b_path).convert("RGB")
    if a.size != b.size:
        return False, f"ukuran beda {a.size} vs {b.size}"
    diff = ImageChops.difference(a, b)
    total = a.size[0] * a.size[1]
    mean = sum(ImageStat.Stat(diff).mean) / 3
    # piksel "beda" = salah satu kanal selisihnya > PIX_TOL
    r, g, bl = diff.split()
    over = ImageChops.lighter(ImageChops.lighter(
        r.point(lambda v: 255 if v > PIX_TOL else 0),
        g.point(lambda v: 255 if v > PIX_TOL else 0)),
        bl.point(lambda v: 255 if v > PIX_TOL else 0))
    big = over.histogram()[255] / total
    ok = mean <= MEAN_MAX and big <= FRAC_MAX
    return ok, f"rata-rata={mean:.3f} (maks {MEAN_MAX}) · piksel_beda={big*100:.3f}% (maks {FRAC_MAX*100:.2f}%)"

def main(argv):
    update = "--update" in argv
    argv = [x for x in argv if x != "--update"]
    if len(argv) != 2:
        print(__doc__); return 2
    got_dir, base_dir = argv
    pngs = sorted(f for f in os.listdir(got_dir) if f.endswith(".png"))
    if not pngs:
        print(f"tidak ada PNG di {got_dir}"); return 2
    if update:
        os.makedirs(base_dir, exist_ok=True)
        for f in pngs:
            shutil.copy(os.path.join(got_dir, f), os.path.join(base_dir, f))
            print(f"BASELINE  {f}")
        return 0
    fail = 0
    for f in pngs:
        bp = os.path.join(base_dir, f)
        if not os.path.exists(bp):
            print(f"❌ {f}: baseline tidak ada"); fail += 1; continue
        ok, info = compare(os.path.join(got_dir, f), bp)
        print(f"{'✅' if ok else '❌'} {f}: {info}")
        fail += 0 if ok else 1
    print("SEMUA VISUAL LULUS ✅" if fail == 0 else f"{fail} REGRESI VISUAL ❌")
    return 1 if fail else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
