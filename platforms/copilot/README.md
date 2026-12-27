# GitHub Copilot

Instruksi repository-wide untuk GitHub Copilot (Chat, CLI, cloud agent, code review).

```bash
./install.sh copilot
```

Hasilnya:

- `<proyek>/.github/copilot-instructions.md` — instruksi repo-wide (dibaca semua permintaan)
- `<proyek>/template/` — engine Remotion (kalau belum ada)

Global (opsional):

```bash
./install.sh copilot --global   # → ~/.copilot/copilot-instructions.md
```

## Atur cara aktifnya

| Permukaan | Cara |
|---|---|
| VS Code / JetBrains | aktif otomatis dari `.github/copilot-instructions.md` (cek References di jawaban) |
| github.com Copilot Chat | tambahkan repo sebagai attachment |
| Copilot CLI | `copilot` di folder repo — baca otomatis |
| Code review | aktif by default; matikan di Settings → Copilot → Code review |

## Catatan

- File ini **repo-wide**, jadi semua permintaan di repo ini membawa aturan gaya — cocok
  untuk repo khusus kartun 3D. Kalau repo dipakai untuk projek lain juga, gunakan rule
  path-specific (`.github/instructions/*.instructions.md`) atau target lain.
- Template render tetap disalin ke folder proyek.
