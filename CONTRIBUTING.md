# Kontribusi

Terima kasih mau bantu! Repo ini sengaja dibuat sederhana: **satu sumber kebenaran** (`SKILL.md`),
dan semua file platform dibangkitkan darinya.

## Alur perubahan

1. **Ubah `SKILL.md`** (aturan gaya / alur kerja) — jangan mengedit file di `platforms/` langsung.
2. **Bangun ulang** file platform:

   ```bash
   python3 scripts/sync.py
   ```

3. **Jalankan tes**:

   ```bash
   bash scripts/selftest.sh
   ```

4. **Commit** — CI akan memastikan tidak ada file platform yang "drift" dari `SKILL.md`.

## Menambah platform baru

1. Buat folder `platforms/<nama>/` berisi aturan gaya (biasanya salinan isi `SKILL.md`
   dengan frontmatter khusus platform).
2. Daftarkan di `scripts/sync.py` (bagian `TARGETS`).
3. Tambahkan `do_<nama>()` dan `describe` di `install.sh`.
4. Tambahkan baris di tabel platform pada `README.md`.
5. Jalankan `python3 scripts/sync.py` lalu `bash scripts/selftest.sh`.

## Aturan gaya penulisan

- Bahasa Indonesia, nada santai-teknis ( ikut `SKILL.md` yang ada).
- Perintah CLI selalu ditulis lengkap dengan contoh.
- Jangan tambah dependensi kalau bisa dihindari.

## Melaporkan bug

Buka issue dengan: platform yang dipakai, versi Node (`node -v`), sistem operasi, dan output
`install.sh` / prompt yang dipakai.
