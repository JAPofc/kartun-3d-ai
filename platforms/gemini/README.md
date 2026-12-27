# Gemini CLI / Gemini app

## Gemini CLI (bisa render langsung)

`GEMINI.md` ini dipakai Gemini CLI sebagai aturan always-on. Pasang:

```bash
# per-proyek (tinggal di folder ini):
./install.sh gemini

# semua proyek di mesin ini:
./install.sh gemini --global
```

Lalu di folder proyek, jalankan `gemini` dan ketik misalnya:

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

Gemini CLI bisa menjalankan Node.js/Remotion, jadi alur lengkap (naskah → animasi → render → finish) bisa dikerjakan di sini.

## Gemini app (gemini.google.com)

Gemini app tidak punya file aturan, tapi punya **Gem** (instruksi kustom):

1. Klik ikon roda gigi → **Gemini Apps extensions** → buat Gem baru, atau
2. Lebih simpel: copy-paste `platforms/chatgpt/chat-prompt.md` ke chat Gemini.

Batasan sama seperti ChatGPT: Gemini app tidak merender video — dia jadi penulis + sutradara, hasilnya diserahkan ke agent coding.
