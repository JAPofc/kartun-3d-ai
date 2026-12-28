#!/usr/bin/env bash
# Tes instalasi semua platform ke folder sementara.
# Jalankan: bash scripts/selftest.sh   (juga dipakai CI)
set -euo pipefail

PKG="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

fail=0
check() { # $1 = path, $2 = label
  if [ -e "$1" ]; then
    echo "  ✅ $2"
  else
    echo "  ❌ $2  ->  $1"
    fail=1
  fi
}

echo "== pasang per-proyek =="
mkdir -p "$TMP/h" "$TMP/p"
HOME="$TMP/h" bash -c "cd '$TMP/p' && '$PKG/install.sh' claude gemini antigravity codex cursor windsurf aider cline roo opencode >/dev/null"

check "$TMP/h/.claude/skills/kartun-3d/SKILL.md"     "Claude Code  -> SKILL.md"
check "$TMP/h/.claude/skills/kartun-3d/template/package.json" "Claude Code  -> template/"
check "$TMP/p/GEMINI.md"                              "Gemini CLI   -> GEMINI.md"
check "$TMP/p/.agents/rules/kartun-3d.md"             "Antigravity  -> rule"
check "$TMP/p/AGENTS.md"                              "Antigravity  -> AGENTS.md"
check "$TMP/p/.cursor/rules/kartun-3d.mdc"            "Cursor       -> .mdc"
check "$TMP/p/.devin/rules/kartun-3d.md"              "Windsurf     -> .devin/rules"
check "$TMP/p/CONVENTIONS.md"                         "Aider        -> CONVENTIONS.md"
check "$TMP/p/.aider.conf.yml"                        "Aider        -> .aider.conf.yml"
check "$TMP/p/.clinerules"                            "Cline        -> .clinerules"
check "$TMP/p/.roo/rules/kartun-3d.md"                "Roo Code     -> .roo/rules"
check "$TMP/p/template/package.json"                  "template/    -> disalin"

echo "== platform baru (batch 1.2) =="
HOME="$TMP/h" bash -c "cd '$TMP/p' && '$PKG/install.sh' copilot trae qwen jetbrains devin >/dev/null"
check "$TMP/p/.github/copilot-instructions.md"        "Copilot      -> .github/copilot-instructions.md"
check "$TMP/p/.trae/rules/kartun-3d.md"               "Trae         -> .trae/rules"
check "$TMP/p/QWEN.md"                                "Qwen Code    -> QWEN.md"
check "$TMP/p/.aiassistant/rules/kartun-3d.md"        "JetBrains    -> .aiassistant/rules"
check "$TMP/p/.devin/rules/kartun-3d.md"              "Devin        -> .devin/rules"
grep -q "alwaysApply: true" "$TMP/p/.trae/rules/kartun-3d.md" && echo "  ✅ Trae berfrontmatter" || { echo "  ❌ Trae frontmatter hilang"; fail=1; }

echo "== uninstall & repair =="
HOME="$TMP/h" bash -c "cd '$TMP/p' && '$PKG/install.sh' --uninstall trae >/dev/null"
[ ! -e "$TMP/p/.trae/rules/kartun-3d.md" ] && echo "  ✅ uninstall trae" || { echo "  ❌ uninstall trae gagal"; fail=1; }
HOME="$TMP/h" bash -c "cd '$TMP/p' && '$PKG/install.sh' --repair qwen >/dev/null"
check "$TMP/p/QWEN.md" "repair qwen -> QWEN.md dipasang ulang"
check "$TMP/p/template/package.json" "repair tidak menghapus template/"
DRY="$(HOME="$TMP/h" bash -c "cd '$TMP/p' && '$PKG/install.sh' --dry-run devin")"
case "$DRY" in *"devin"*) echo "  ✅ dry-run";; *) echo "  ❌ dry-run"; fail=1;; esac

echo "== pasang global =="
mkdir -p "$TMP/h2"
HOME="$TMP/h2" bash -c "cd '$TMP/p' && '$PKG/install.sh' gemini antigravity codex opencode --global >/dev/null"

check "$TMP/h2/.gemini/GEMINI.md"                     "Gemini CLI   -> global"
check "$TMP/h2/.gemini/config/rules/kartun-3d.md"     "Antigravity  -> global"
check "$TMP/h2/.codex/AGENTS.md"                      "Codex        -> global"
check "$TMP/h2/.config/opencode/AGENTS.md"            "OpenCode     -> global"

echo "== katalog gaya =="
python3 "$PKG/scripts/validate_styles.py" >/dev/null && echo "  ✅ katalog 24 gaya valid" || { echo "  ❌ katalog gaya tidak valid"; fail=1; }

echo "== isi file platform =="
grep -q "kartun 3D" "$TMP/p/CONVENTIONS.md" && echo "  ✅ CONVENTIONS.md berisi aturan" || { echo "  ❌ CONVENTIONS.md kosong"; fail=1; }
grep -q "model_decision" "$TMP/p/.devin/rules/kartun-3d.md" && echo "  ✅ Windsurf rule berfrontmatter" || { echo "  ❌ Windsurf frontmatter hilang"; fail=1; }

echo
if [ "$fail" = 0 ]; then echo "SEMUA TES LULUS ✅"; else echo "ADA TES GAGAL ❌"; exit 1; fi
