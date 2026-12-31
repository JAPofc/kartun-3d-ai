#!/usr/bin/env python3
"""Bangun lembar galeri per keluarga dari still hasil sweep.

Sumber still: `template/out/sweep/` (`<id>.png` untuk galeri, `paper-<id>.png`
untuk kertas, `K1.png`/`K2.png`/`K3.png` untuk keluarga kartun).
Hasil: `styles/gallery/<keluarga>.jpg` — dipakai di `styles/README.md`.

Render semua still dulu, misalnya:

    cd template
    for id in <daftar-id-galeri>; do
      npx remotion still src/index.tsx "STYLE-$id" "out/sweep/$id.png" --frame=75 --scale=0.5 --concurrency=1
    done
    for id in <daftar-id-kertas>; do
      npx remotion still src/index.tsx "PAPER-$id" "out/sweep/paper-$id.png" --frame=75 --scale=0.5 --concurrency=1
    done
    for k in K1 K2 K3; do
      npx remotion still src/index.tsx "$k" "out/sweep/$k.png" --frame=150 --scale=0.5 --concurrency=1
    done

Lalu: `python3 scripts/make_gallery.py` (butuh Pillow: `pip install pillow`).
"""
import json
import pathlib
import sys

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("Butuh Pillow: pip install pillow")

ROOT = pathlib.Path(__file__).resolve().parent.parent
SWEEP = ROOT / "template/out/sweep"
OUT = ROOT / "styles/gallery"
TW, TH, LABEL, COLS = 320, 569, 40, 3


def font(bold: bool, size: int):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for base in ("/usr/share/fonts/truetype/dejavu/",):
        p = pathlib.Path(base) / name
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()


def main() -> int:
    catalog = json.loads((ROOT / "styles/catalog.json").read_text(encoding="utf-8"))
    fams: dict[str, list[dict]] = {}
    for s in catalog["gaya"]:
        fams.setdefault(s["keluarga"], []).append(s)

    OUT.mkdir(parents=True, exist_ok=True)
    missing = []
    for fam, items in fams.items():
        cells = []
        if fam == "kartun":
            for k in ("K1", "K2", "K3"):
                p = SWEEP / f"{k}.png"
                if p.exists():
                    cells.append((f"{k} · kartun-3d", p))
                else:
                    missing.append(p.name)
        else:
            for s in items:
                cand = [SWEEP / f"{s['id']}.png", SWEEP / f"paper-{s['id']}.png"]
                p = next((c for c in cand if c.exists()), None)
                if p:
                    cells.append((s["id"], p))
                else:
                    missing.append(s["id"] + ".png")
        if not cells:
            continue
        rows = (len(cells) + COLS - 1) // COLS
        W = COLS * TW + (COLS + 1) * 16
        H = rows * (TH + LABEL) + (rows + 1) * 16 + 56
        sheet = Image.new("RGB", (W, H), (24, 24, 32))
        d = ImageDraw.Draw(sheet)
        d.text((16, 12), fam, fill=(255, 255, 255), font=font(True, 26))
        for i, (label, p) in enumerate(cells):
            r, c = divmod(i, COLS)
            x = 16 + c * (TW + 16)
            y = 56 + 16 + r * (TH + LABEL + 16)
            sheet.paste(Image.open(p).convert("RGB").resize((TW, TH)), (x, y))
            d.text((x + 4, y + TH + 8), label, fill=(255, 220, 120), font=font(False, 22))
        out = OUT / f"{fam}.jpg"
        sheet.save(out, quality=85, optimize=True)
        print(f"{out.relative_to(ROOT)}: {len(cells)} gaya")

    if missing:
        print(f"\nStill belum ada ({len(missing)}): " + ", ".join(missing), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
