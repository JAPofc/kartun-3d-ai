#!/usr/bin/env python3
"""Bangun ulang file per-platform dari SKILL.md (sumber kebenaran).

Jalankan:  python3 scripts/sync.py
File yang dihasilkan: platforms/<platform>/...
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
skill = (ROOT / "SKILL.md").read_text(encoding="utf-8")

# Pisahkan frontmatter YAML dari isi.
m = re.match(r"^---\n.*?\n---\n\n?", skill, re.S)
body = skill[m.end():] if m else skill

# (jenis, nilai): "copy" = salinan persis; "header" = teks header + isi; "fm" = frontmatter + isi
TARGETS = {
    "claude-code/SKILL.md": ("copy", None),
    "gemini/GEMINI.md": ("header", """# Kartun 3D — aturan gaya

File ini dibaca otomatis oleh **Gemini CLI** dan **Antigravity** (standalone, always-on).
Isinya aturan gaya + alur kerja. Template proyek ada di folder `template/` — copy ke
folder kerja sebelum dipakai.

"""),
    "codex/AGENTS.md": ("header", """# Kartun 3D — aturan gaya

Aturan gaya + alur kerja untuk video Shorts/Reels kartun 3D (Remotion + three.js).
Template proyek ada di folder `template/` — copy ke folder kerja sebelum dipakai.

"""),
    "opencode/AGENTS.md": ("header", """# Kartun 3D — aturan gaya

Aturan gaya + alur kerja untuk video Shorts/Reels kartun 3D (Remotion + three.js).
Template proyek ada di folder `template/` — copy ke folder kerja sebelum dipakai.
(OpenCode juga membaca skill Claude Code di ~/.claude/skills/, jadi `./install.sh claude`
sudah otomatis mendukung OpenCode.)

"""),
    "aider/CONVENTIONS.md": ("header", """# Kartun 3D — konvensi proyek

Aturan gaya + alur kerja untuk video Shorts/Reels kartun 3D (Remotion + three.js).
Template proyek ada di folder `template/` — copy ke folder kerja sebelum dipakai.

"""),
    "cline/clinerules.md": ("header", """# Kartun 3D — aturan gaya

Aturan gaya + alur kerja untuk video Shorts/Reels kartun 3D (Remotion + three.js).
Template proyek ada di folder `template/` — copy ke folder kerja sebelum dipakai.
File ini untuk Cline (`.clinerules`) dan Roo Code (`.roo/rules/`).

"""),
    "antigravity/.agents/rules/kartun-3d.md": ("fm", [
        "trigger: model_decision",
        'description: "Pakai untuk video kartun 3D, cerita sejarah absurd, atau Shorts/Reels gaya kartun 3D (perang emu, bug komputer, Napoleon kelinci, dsb)."',
    ]),
    "windsurf/rules/kartun-3d.md": ("fm", [
        "trigger: model_decision",
        'description: "Pakai untuk video kartun 3D, cerita sejarah absurd, atau Shorts/Reels gaya kartun 3D (perang emu, bug komputer, Napoleon kelinci, dsb)."',
    ]),
    "cursor/kartun-3d.mdc": ("fm", [
        "description: Kartun 3D — aturan gaya video Shorts 9:16 (Remotion + three.js)",
        'globs: "**/src/cartoon/**, **/src/shorts/**, **/template/**"',
        "alwaysApply: false",
    ]),
}

for rel, (kind, value) in TARGETS.items():
    if kind == "copy":
        content = skill
    elif kind == "header":
        content = value + body
    else:  # frontmatter
        content = "---\n" + "\n".join(value) + "\n---\n\n" + body
    out = ROOT / "platforms" / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(content, encoding="utf-8")
    print(f" OK  platforms/{rel}  ({len(content)} bytes)")
