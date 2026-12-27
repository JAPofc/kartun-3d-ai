# Platform Matrix

Detail teknis tiap adaptor platform — lokasi file, mode aktif, dan cakupan global.

| Platform | Berkas yang dipasang | Mode aktif | Global? | Catatan |
|---|---|---|---|---|
| **Claude Code** | `~/.claude/skills/kartun-3d/` (seluruh paket + `template/`) | skill on-demand | — | Instalasi paling lengkap |
| **Antigravity** | `AGENTS.md` + `.agents/rules/kartun-3d.md` | `model_decision` | ✅ `~/.gemini/config/rules/` | `.agents/rules/` maks 24 KB/file; anggaran aturan 20k token |
| **Gemini CLI** | `GEMINI.md` | always-on | ✅ `~/.gemini/GEMINI.md` | Juga dibaca Antigravity |
| **Codex** | `AGENTS.md` | always-on | ✅ `~/.codex/AGENTS.md` | Berbagi `AGENTS.md` dengan Antigravity/OpenCode |
| **Cursor** | `.cursor/rules/kartun-3d.mdc` | glob (`src/cartoon/**`, `src/shorts/**`, `template/**`) | ❌ | Format `.mdc` (baru); `.cursorrules` = legacy |
| **Windsurf / Devin** | `.devin/rules/kartun-3d.md` | `model_decision` | ⚠️ pointer saja | `.windsurf/rules/` fallback versi lama; global dibatasi 6.000 char |
| **Aider** | `CONVENTIONS.md` + `.aider.conf.yml` | read-only via `read:` | ❌ | Daftar `read:` di `.aider.conf.yml` |
| **Cline** | `.clinerules` | always-on | ❌ | Juga tersedia mode folder `.clinerules/` |
| **Roo Code** | `.roo/rules/kartun-3d.md` | always-on (semua mode) | ✅ `~/.roo/rules/` | Bisa juga `.roo/rules-code/` untuk mode tertentu |
| **OpenCode** | `AGENTS.md` | always-on | ✅ `~/.config/opencode/AGENTS.md` | Membaca skill Claude Code (`~/.claude/skills/`) juga |
| **GitHub Copilot** | `.github/copilot-instructions.md` | always-on (repo-wide) | ✅ `~/.copilot/copilot-instructions.md` | Path-specific `.github/instructions/*.instructions.md` (`applyTo`) belum dipasang otomatis |
| **Trae** | `.trae/rules/kartun-3d.md` | `alwaysApply: true` | ❌ | Rule dibaca rekursif sampai 3 level; skill `.trae/skills/` belum dipakai |
| **Qwen Code** | `QWEN.md` | always-on | ✅ `~/.qwen/QWEN.md` | Juga membaca `AGENTS.md`; `.qwen/rules/*.md` (frontmatter `paths:`) opsional |
| **JetBrains AI** | `.aiassistant/rules/kartun-3d.md` + `AGENTS.md` | By model decision (sebut “kartun 3D”) | ❌ | Atur di Settings → Tools → AI Assistant → Rules; Junie/Claude Agent membaca `AGENTS.md` |
| **Devin** | `.devin/rules/kartun-3d.md` | `model_decision` | ❌ | Format sama dengan Windsurf (`trigger` + `description`); batas 12.000 char |
| **ChatGPT** | — (Custom GPT / prompt tempel) | manual | — | Peran: penulis + sutradara; hasil diserahkan ke agent coding |
| **Gemini app** | — (prompt tempel / Gem) | manual | — | Sama seperti ChatGPT |

## Ringkasan aturan penempatan

- **`AGENTS.md` dipakai bersama** oleh Antigravity, Codex, OpenCode, Qwen Code, dan JetBrains.
  Dipasang barengan, isinya saling menimpa dan sama-sama berfungsi. Dipasang barengan,
  isinya saling menimpa — tetap berfungsi, tapi untuk konfigurasi beda sebaiknya dipisah.
- **`template/` disalin** ke folder proyek untuk platform yang butuh menjalankan render
  (semua kecuali ChatGPT/Gemini app).
- **ChatGPT & Gemini app** tidak menjalankan Node/Remotion, jadi mereka berhenti di tahap
  naskah + tabel shot dan menulis instruksi serah terima.

## Verifikasi

```bash
bash scripts/selftest.sh     # memasang semua platform ke folder sementara & memeriksa
```
