# Daftar cek QA

Dipakai sebelum video diunggah. Tiap langkah punya bukti yang bisa diperiksa,
bukan sekadar "kelihatannya oke".

## 1. Sebelum render (naskah & shot)

- [ ] Naskah 75–90 kata (±2,8 kata/detik → durasi 30–35 detik).
- [ ] `shots/<ID>.md` punya ≥ 10 baris, dimulai dari `0-3`, tanpa celah waktu.
- [ ] Setiap shot punya gerakan kamera (push-in, luncuran, atau potongan).
- [ ] Karakter yang tampil sudah punya kartu di `characters/` (lihat `new-character.sh`).
- [ ] Fakta angka dan tahun punya sumber yang bisa dibuka (kolom "Sumber" di naskah).
- [ ] Bahan dari tautan berita sudah ditulis ulang, tidak disalin.

## 2. Render

- [ ] Render lewat `tools/render-batch.sh`, bukan perintah manual, agar log tersimpan di `logs/`.
- [ ] Mesin RAM ≤ 2 GB: pakai `SCALE=0.5 CONCURRENCY=1`.
- [ ] Render penuh 1080×1920 pada mesin kecil bisa memakan waktu berjam-jam. Catat
      waktu dan hasilnya di `FAILURES.md` atau catatan rilis, jangan diasumsikan.
- [ ] Setelah render: `out/<ID>.mp4` ada dan tidak nol byte.

## 3. Pasca-produksi (`finish.mjs`)

- [ ] Loudness −14 LUFS (dicek otomatis oleh `finish.mjs`).
- [ ] Tidak ada frame beku lebih dari 2 detik (peringatan dicetak `finish.mjs`).
- [ ] Hasil akhir `out/<ID>_final.mp4` yang dipakai untuk unggah, bukan `<ID>.mp4` mentah.

## 4. Sebelum publikasi (`yt-publish.mjs`)

- [ ] Judul ≤ 100 karakter.
- [ ] Bab timestamp dibuat (≥ 3 bab, dimulai 0:00). Kalau tidak, periksa `shots/<ID>.md`.
- [ ] Atribusi paket dicantumkan di deskripsi (lihat syarat atribusi di `LICENSE`).
- [ ] Narasi memakai suara yang berizin untuk kebutuhan itu.

## 5. Setelah perubahan kode paket

- [ ] `python3 scripts/sync.py` tidak mengubah apa pun (tidak ada drift).
- [ ] `bash scripts/selftest.sh` lulus.
- [ ] `scripts/selftest.ps1` lulus di Windows (dijalankan oleh CI `install-windows`).
- [ ] Snapshot visual K1–K3 sesuai baseline, atau perubahannya disengaja dan baseline diperbarui.
