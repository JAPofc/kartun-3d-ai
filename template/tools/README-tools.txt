Alat template (jalankan dari folder template/):
  bash tools/new-story.sh <ID> "<topik>"        kerangka naskah + shot
  bash tools/new-character.sh <nama> "<desk>"   kartu karakter (characters/)
  node  tools/story-from-url.mjs <url> [ID]     bahan naskah dari tautan (tulis ulang!)
  bash tools/render-batch.sh K1 K2 K3           render berurutan + finish
  node  tools/yt-publish.mjs <ID>               metadata publikasi (judul/deskripsi/bab)
