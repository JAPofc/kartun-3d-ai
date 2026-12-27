#!/usr/bin/env bash
# Pasang skill kartun-3d ke platform pilihan.
#
#   ./install.sh                      # semua platform
#   ./install.sh claude               # satu platform
#   ./install.sh gemini --global      # global (~/.gemini) — juga: antigravity, codex, opencode
#   ./install.sh --list               # daftar platform + tujuan pemasangan
#   ./install.sh --dry-run claude     # lihat rencana, tanpa mengubah apa pun
#   ./install.sh --uninstall claude   # copot pemasangan
#
# Platform: claude chatgpt gemini antigravity codex cursor windsurf aider cline roo opencode
set -euo pipefail

PKG="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GLOBAL=0; DRY=0; UNINSTALL=0; LIST=0
TARGETS=()
for a in "$@"; do
  case "$a" in
    --global) GLOBAL=1 ;;
    --dry-run) DRY=1 ;;
    --uninstall) UNINSTALL=1 ;;
    --list) LIST=1 ;;
    --) ;;
    -*) echo "opsi tidak dikenal: $a"; exit 1 ;;
    *) TARGETS+=("$a") ;;
  esac
done

PLATFORM_LIST="claude chatgpt gemini antigravity codex cursor windsurf aider cline roo opencode"

describe() {
  case "$1" in
    claude)      echo "$HOME/.claude/skills/kartun-3d  (seluruh paket + template/)" ;;
    gemini)      [ "$GLOBAL" = 1 ] && echo "$HOME/.gemini/GEMINI.md" || echo "$PWD/GEMINI.md + template/" ;;
    antigravity) [ "$GLOBAL" = 1 ] && echo "$HOME/.gemini/config/rules/kartun-3d.md" || echo "$PWD/AGENTS.md + $PWD/.agents/rules/kartun-3d.md + template/" ;;
    codex)       [ "$GLOBAL" = 1 ] && echo "$HOME/.codex/AGENTS.md" || echo "$PWD/AGENTS.md + template/" ;;
    cursor)      echo "$PWD/.cursor/rules/kartun-3d.mdc" ;;
    windsurf)    [ "$GLOBAL" = 1 ] && echo "$HOME/.codeium/windsurf/memories/global_rules.md (pointer)" || echo "$PWD/.devin/rules/kartun-3d.md + template/" ;;
    aider)       echo "$PWD/CONVENTIONS.md + $PWD/.aider.conf.yml + template/" ;;
    cline)       echo "$PWD/.clinerules + template/" ;;
    roo)         echo "$PWD/.roo/rules/kartun-3d.md + template/" ;;
    opencode)    [ "$GLOBAL" = 1 ] && echo "$HOME/.config/opencode/AGENTS.md" || echo "$PWD/AGENTS.md + template/" ;;
    chatgpt)     echo "(tanpa instalasi — lihat platforms/chatgpt/README.md)" ;;
    *)           echo "?" ;;
  esac
}

if [ "$LIST" = 1 ]; then
  echo "Platform yang didukung:"
  for t in $PLATFORM_LIST; do printf '  %-12s %s\n' "$t" "$(describe "$t")"; done
  exit 0
fi

if [ ${#TARGETS[@]} -eq 0 ] || printf '%s\n' "${TARGETS[@]}" | grep -qx semua; then
  TARGETS=(claude gemini antigravity codex cursor windsurf aider cline roo opencode)
  SEMUA=1
else
  SEMUA=0
fi

if [ "$DRY" = 1 ]; then
  echo "Rencana pemasangan (dry-run — tidak ada yang diubah):"
  for t in "${TARGETS[@]}"; do printf '  %-12s %s\n' "$t" "$(describe "$t")"; done
  exit 0
fi

if [ "$UNINSTALL" = 1 ]; then
  for t in "${TARGETS[@]}"; do
    case "$t" in
      claude)      rm -rf "$HOME/.claude/skills/kartun-3d" ;;
      gemini)      [ "$GLOBAL" = 1 ] && rm -f "$HOME/.gemini/GEMINI.md" || rm -f "$PWD/GEMINI.md" ;;
      antigravity) if [ "$GLOBAL" = 1 ]; then rm -f "$HOME/.gemini/config/rules/kartun-3d.md"; else rm -f "$PWD/.agents/rules/kartun-3d.md"; fi ;;
      codex)       [ "$GLOBAL" = 1 ] && rm -f "$HOME/.codex/AGENTS.md" || rm -f "$PWD/AGENTS.md" ;;
      cursor)      rm -f "$PWD/.cursor/rules/kartun-3d.mdc" ;;
      windsurf)    rm -f "$HOME/.codeium/windsurf/memories/global_rules.md" "$PWD/.devin/rules/kartun-3d.md" ;;
      aider)       rm -f "$PWD/CONVENTIONS.md" "$PWD/.aider.conf.yml" ;;
      cline)       rm -f "$PWD/.clinerules" ;;
      roo)         rm -f "$PWD/.roo/rules/kartun-3d.md" ;;
      opencode)    [ "$GLOBAL" = 1 ] && rm -f "$HOME/.config/opencode/AGENTS.md" || rm -f "$PWD/AGENTS.md" ;;
      chatgpt)     : ;;
      *) echo "target tidak dikenal: $t"; exit 1 ;;
    esac
    echo "  dicopot: $t"
  done
  echo "Selesai. (template/ sengaja dibiarkan — hapus manual kalau mau.)"
  exit 0
fi

copy_template() { # $1 = folder tujuan
  if [ -d "$1/template" ] && [ -f "$1/template/package.json" ]; then
    echo "     template/ sudah ada, dilewati"
  else
    mkdir -p "$1/template"
    (cd "$PKG/template" && tar cf - --exclude=node_modules .) | (cd "$1/template" && tar xf -)
    echo "     template/ disalin"
  fi
}

do_claude() {
  local dst="$HOME/.claude/skills/kartun-3d"
  rm -rf "$dst"; mkdir -p "$dst"
  (cd "$PKG" && tar cf - --exclude=node_modules --exclude=.git .) | (cd "$dst" && tar xf -)
  echo "OK  Claude Code  -> $dst"
}

do_gemini() {
  if [ "$GLOBAL" = 1 ]; then
    mkdir -p "$HOME/.gemini"
    cp "$PKG/platforms/gemini/GEMINI.md" "$HOME/.gemini/GEMINI.md"
    echo "OK  Gemini CLI   -> $HOME/.gemini/GEMINI.md (global)"
  else
    cp "$PKG/platforms/gemini/GEMINI.md" "$PWD/GEMINI.md"
    copy_template "$PWD"
    echo "OK  Gemini CLI   -> $PWD/GEMINI.md"
  fi
}

do_antigravity() {
  if [ "$GLOBAL" = 1 ]; then
    mkdir -p "$HOME/.gemini/config/rules"
    cp "$PKG/platforms/antigravity/.agents/rules/kartun-3d.md" "$HOME/.gemini/config/rules/kartun-3d.md"
    echo "OK  Antigravity  -> $HOME/.gemini/config/rules/kartun-3d.md (global)"
  else
    cp "$PKG/platforms/antigravity/AGENTS.md" "$PWD/AGENTS.md"
    mkdir -p "$PWD/.agents/rules"
    cp "$PKG/platforms/antigravity/.agents/rules/kartun-3d.md" "$PWD/.agents/rules/kartun-3d.md"
    copy_template "$PWD"
    echo "OK  Antigravity  -> $PWD/AGENTS.md + $PWD/.agents/rules/kartun-3d.md"
  fi
}

do_codex() {
  if [ "$GLOBAL" = 1 ]; then
    mkdir -p "$HOME/.codex"
    cp "$PKG/platforms/codex/AGENTS.md" "$HOME/.codex/AGENTS.md"
    echo "OK  Codex        -> $HOME/.codex/AGENTS.md (global)"
  else
    cp "$PKG/platforms/codex/AGENTS.md" "$PWD/AGENTS.md"
    copy_template "$PWD"
    echo "OK  Codex        -> $PWD/AGENTS.md"
  fi
}

do_cursor() {
  if [ "$GLOBAL" = 1 ]; then
    echo "--  Cursor tidak punya aturan global; pasang per-proyek (tanpa --global)."
    return 0
  fi
  mkdir -p "$PWD/.cursor/rules"
  cp "$PKG/platforms/cursor/kartun-3d.mdc" "$PWD/.cursor/rules/kartun-3d.mdc"
  echo "OK  Cursor       -> $PWD/.cursor/rules/kartun-3d.mdc"
}

do_windsurf() {
  if [ "$GLOBAL" = 1 ]; then
    mkdir -p "$HOME/.codeium/windsurf/memories"
    cat > "$HOME/.codeium/windsurf/memories/global_rules.md" <<'EOF'
# Kartun 3D
Aturan global Windsurf/Devin dibatasi 6.000 karakter, sedangkan skill kartun-3d ±7 KB.
Jadi pasang per-proyek saja: `./install.sh windsurf` (materi lengkap: platforms/windsurf/rules/kartun-3d.md).
EOF
    echo "OK  Windsurf     -> global_rules.md (pointer; penuh = per-proyek)"
  else
    mkdir -p "$PWD/.devin/rules"
    cp "$PKG/platforms/windsurf/rules/kartun-3d.md" "$PWD/.devin/rules/kartun-3d.md"
    copy_template "$PWD"
    echo "OK  Windsurf     -> $PWD/.devin/rules/kartun-3d.md"
  fi
}

do_aider() {
  cp "$PKG/platforms/aider/CONVENTIONS.md" "$PWD/CONVENTIONS.md"
  if [ -f "$PWD/.aider.conf.yml" ]; then
    echo "     .aider.conf.yml sudah ada — tambahkan:  read: [CONVENTIONS.md]"
  else
    printf 'read: [CONVENTIONS.md]\n' > "$PWD/.aider.conf.yml"
    echo "     .aider.conf.yml dibuat (read: CONVENTIONS.md)"
  fi
  copy_template "$PWD"
  echo "OK  Aider        -> $PWD/CONVENTIONS.md"
}

do_cline() {
  cp "$PKG/platforms/cline/clinerules.md" "$PWD/.clinerules"
  copy_template "$PWD"
  echo "OK  Cline        -> $PWD/.clinerules"
}

do_roo() {
  mkdir -p "$PWD/.roo/rules"
  cp "$PKG/platforms/cline/clinerules.md" "$PWD/.roo/rules/kartun-3d.md"
  copy_template "$PWD"
  echo "OK  Roo Code     -> $PWD/.roo/rules/kartun-3d.md"
}

do_opencode() {
  if [ "$GLOBAL" = 1 ]; then
    mkdir -p "$HOME/.config/opencode"
    cp "$PKG/platforms/opencode/AGENTS.md" "$HOME/.config/opencode/AGENTS.md"
    echo "OK  OpenCode     -> $HOME/.config/opencode/AGENTS.md (global)"
  else
    cp "$PKG/platforms/opencode/AGENTS.md" "$PWD/AGENTS.md"
    copy_template "$PWD"
    echo "OK  OpenCode     -> $PWD/AGENTS.md"
  fi
}

do_chatgpt() {
  echo "--  ChatGPT tidak bisa di-'install'. Buka platforms/chatgpt/README.md"
  echo "    (buat Custom GPT, atau copy-paste platforms/chatgpt/chat-prompt.md)."
}

for t in "${TARGETS[@]}"; do
  case "$t" in
    claude|chatgpt|gemini|antigravity|codex|cursor|windsurf|aider|cline|roo|opencode) "do_$t" ;;
    *) echo "target tidak dikenal: $t"; echo "coba: ./install.sh --list"; exit 1 ;;
  esac
done
[ "$SEMUA" = 1 ] && do_chatgpt
echo "Selesai. Prasyarat: Node.js 20+ dan ffmpeg (https://nodejs.org, https://ffmpeg.org)."
