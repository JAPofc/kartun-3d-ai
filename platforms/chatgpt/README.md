# ChatGPT

ChatGPT (web/app) **tidak bisa menjalankan Node.js + Remotion**, jadi di sini peran ChatGPT
adalah **penulis + sutradara**: riset fakta, naskah, tabel shot, dan daftar aset. Hasilnya
diserahkan ke agent coding (Claude Code / Antigravity / Gemini CLI) untuk dirender.

## Opsi A — Custom GPT (paling praktis)

1. Buka https://chatgpt.com/gpts/editor → **Create a GPT**.
2. Isi **Name**: `Kartun 3D Director`.
3. Tempel isi `gpt-instructions.md` ke kolom **Instructions**.
4. Centang **Web browsing** (buat riset fakta).
5. Save → pakai GPT-nya. Tiap jawaban sudah berformat siap serah terima.

## Opsi B — Chat biasa (tanpa bikin GPT)

1. Buka chat baru di ChatGPT.
2. Copy-paste isi `chat-prompt.md` (ganti `[topik]` dan `[ID]`).
3. Tempel. ChatGPT langsung masuk mode "Kartun 3D Director".

## Setelah dapat hasil dari ChatGPT

Buka Claude Code / Antigravity / Gemini CLI di folder proyek, lalu bilang:

```
Pakai skill kartun-3d. Ini naskah dan tabel shot dari ChatGPT: [tempel].
Lanjutkan: bikin animasinya, render out/<ID>.mp4, lalu finish.
```

Narasi (`public/vo_k/<ID>.mp3`) tetap disiapkan terpisah: TTS (mis. ElevenLabs) atau
rekaman HP — itu bagian langkah 4 skill.
