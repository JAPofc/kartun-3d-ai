# Qwen Code

`QWEN.md` proyek untuk Qwen Code (terminal agent).

```bash
./install.sh qwen
```

Hasilnya:

- `<proyek>/QWEN.md` — instruksi proyek (dibaca tiap sesi)
- `<proyek>/template/` — engine Remotion (kalau belum ada)

Global (opsional):

```bash
./install.sh qwen --global   # → ~/.qwen/QWEN.md (semua proyek)
```

## Catatan

- Qwen juga membaca `AGENTS.md` — memasang `antigravity`/`codex`/`opencode` di proyek
  yang sama sudah membuat `AGENTS.md`; aturan gaya tetap masuk.
- `.qwen/rules/` (opsional) bisa menampung rule kondisional dengan frontmatter `paths:`.
- Template render disalin ke folder proyek.
