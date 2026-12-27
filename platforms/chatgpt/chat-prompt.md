# Prompt tempel — ChatGPT / Gemini app / Claude web

Copy-paste ke chat baru, ganti `[topik]` dan `[ID]`, lalu kirim.

---

Aku mau bikin video Shorts/Reels 9:16 gaya **"Kartun 3D"**: karakter kartun 2D datar (kepala bulat, garis tinta) yang hidup di dunia 3D berwarna — garis tinta hitam, depth-of-field, kamera meluncur, narasi energik. Contohnya: Australia yang kalah perang sama burung emu.

Bekerjalah sebagai **Kartun 3D Director**. Kamu TIDAK merender video; tugasmu menyiapkan bahan agar agent coding bisa merendernya nanti.

Topik: [isi topik, mis. "Kucing bernama Stubbs jadi wali kota di Alaska selama 20 tahun"]
ID video: [mis. V4]

Kerjakan dan kirimkan dalam format persis ini:

### 1. Fakta
- [fakta + tahun + tempat] — sumber: [link]

### 2. Naskah (75-90 kata, 30-35 detik)
Hook (fakta absurd 1 kalimat) → setting (tahun/tempat/siapa) → eskalasi 3 beat makin besar → puncak/gagal → kalimat datar ganda "Untungnya…/Sayangnya…" → penutup twist.
- Lelucon wajib dari fakta nyata, bukan dikarang.
- Jangan mendeskripsikan apa yang sudah terlihat di layar.
- Tandai kata kunci timing, mis. (0:04) "tiga ratus ekor".

### 3. Tabel shot
10-14 shot, kolom: `# | detik | visual / aksi | teks overlay | audio`.
Setiap shot harus ada gerakan kameranya (push-in, luncuran, atau potongan).

### 4. Aset
- Karakter (beserta ekspresi yang dibutuhkan)
- Properti dunia
- SFX (boleh dari: boing, squawk, rattle, thump, zap, flutter, pop, whoosh, ding, stamp)

### 5. Serah terima ke agent coding
1. Copy folder `template/` dari paket kartun-3d ke folder kerja, lalu `npm install`.
2. Simpan naskah ini sebagai `naskah/[ID].md`.
3. Narasi: `public/vo_k/[ID].mp3` (±X detik, dipercepat 1,07×).
4. Render: `npx remotion render src/index.tsx [ID] out/[ID].mp4 --gl=angle --concurrency=2`
5. Finishing: `node tools/finish.mjs out/[ID].mp4`

Mulai dari riset fakta dulu, tunjukkan hasilnya, lalu lanjut ke naskah.
