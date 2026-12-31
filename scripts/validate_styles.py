#!/usr/bin/env python3
"""Validasi styles/catalog.json: id unik, palet hex valid, rentang nilai benar.

Jumlah gaya tidak dikunci ke satu angka: yang diwajibkan adalah field `jumlah`
di katalog cocok dengan isi `gaya`, dan daftar `keluarga` cocok dengan keluarga
yang benar-benar dipakai entri-entri katalog.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KELUARGA = {"kartun", "kertas-dan-cetak", "3d-dan-sinematik", "grafik-dan-data", "ui-dan-tipografi", "piksel-dan-ascii", "datar-dan-stiker", "permainan-dan-retro"}
MESIN = {"kartun-3d", "kertas", "baru", "galeri"}
GRADE = {"day", "golden", "custom"}
WAJIB = ["id", "nama", "keluarga", "mesin", "grade", "garis", "tekstur", "palet", "kamera", "ringkas"]
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")

def main():
    data = json.loads((ROOT / "styles" / "catalog.json").read_text(encoding="utf-8"))
    errs = []
    gaya = data.get("gaya", [])
    if not gaya: errs.append("katalog kosong: field 'gaya' tidak boleh kosong")
    if data.get("jumlah") != len(gaya): errs.append("field 'jumlah' tidak cocok")
    keluarga_katalog = sorted(data.get("keluarga", []))
    keluarga_terpakai = sorted({g.get("keluarga") for g in gaya if g.get("keluarga")})
    if keluarga_katalog != keluarga_terpakai:
        errs.append(f"field 'keluarga' ({keluarga_katalog}) tidak cocok dengan keluarga terpakai ({keluarga_terpakai})")
    ids = [g.get("id") for g in gaya]
    if len(set(ids)) != len(ids): errs.append("id tidak unik")
    for g in gaya:
        gid = g.get("id", "?")
        for k in WAJIB:
            if k not in g: errs.append(f"{gid}: field '{k}' hilang")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", gid): errs.append(f"{gid}: id harus slug kecil")
        if g.get("keluarga") not in KELUARGA: errs.append(f"{gid}: keluarga tidak dikenal")
        if g.get("mesin") not in MESIN: errs.append(f"{gid}: mesin tidak dikenal")
        if g.get("grade") not in GRADE: errs.append(f"{gid}: grade tidak dikenal")
        for k in ("garis", "tekstur"):
            v = g.get(k)
            if not isinstance(v, (int, float)) or not 0 <= v <= 1: errs.append(f"{gid}: {k} harus 0..1")
        p = g.get("palet", [])
        if len(p) != 3 or not all(HEX.match(c) for c in p): errs.append(f"{gid}: palet harus 3 hex")
    siap = [g["id"] for g in gaya if g.get("mesin") in ("kartun-3d", "kertas", "galeri")]
    print(f"{len(gaya)} gaya · siap render dengan engine sekarang: {len(siap)} · menunggu renderer baru: {len(gaya)-len(siap)}")
    if errs:
        print("GAGAL:"); [print("  -", e) for e in errs]; return 1
    print("KATALOG VALID ✅"); return 0

if __name__ == "__main__":
    sys.exit(main())
