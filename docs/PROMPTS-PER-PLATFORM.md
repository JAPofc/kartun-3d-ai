# Prompt per Platform

Semua platform memakai isi skill yang sama; yang beda cuma **cara mengaktifkannya**.
Prompt di bawah bisa disalin utuh.

## Agent coding (render penuh)

Claude Code · Antigravity · Gemini CLI · Codex · Cursor · Windsurf · Aider · Cline · Roo · OpenCode

```
Pakai skill kartun-3d. Siapin proyek dan render K1 sebagai tes (concurrency 2).
```

```
Pakai skill kartun-3d. Cerita: "[topik]".
Riset faktanya, tulis naskah 30 detik (hook, eskalasi 3 beat, "untungnya/sayangnya", twist),
tunjukin ke aku dulu.
```

```
Bikin shot penutup pakai cahaya sore keemasan, dan naikin cInf close-up detik 5 jadi 15.
```

> Windsurf/Antigravity: aturannya `model_decision`, jadi sebut "kartun 3D" / "video cerita
> kartun" / "sejarah absurd" supaya aturannya aktif. Aider: `CONVENTIONS.md` otomatis terbaca.

## Chat-only (penulis + sutradara)

### ChatGPT — Custom GPT
Buat GPT di https://chatgpt.com/gpts/editor, tempel isi
[`platforms/chatgpt/gpt-instructions.md`](../platforms/chatgpt/gpt-instructions.md),
centang **Web browsing**.

### ChatGPT — chat biasa / Gemini app
Copy-paste [`platforms/chatgpt/chat-prompt.md`](../platforms/chatgpt/chat-prompt.md).

### Hasil dari chat-only → serah terima
```
Pakai skill kartun-3d. Ini naskah dan tabel shot dari ChatGPT: [tempel].
Lanjutkan: bikin animasinya, render out/<ID>.mp4, lalu finish.
```

## Nambah platform / kontribusi
Lihat [`CONTRIBUTING.md`](../CONTRIBUTING.md).
