#Requires -Version 5.1
<#
.SYNOPSIS
  Pasang skill kartun-3d ke platform pilihan (Windows / PowerShell).

.DESCRIPTION
  Padanan install.sh untuk Windows. Token tidak pernah disimpan di mana pun.

.EXAMPLE
  ./install.ps1                       # semua platform
  ./install.ps1 claude                # satu platform
  ./install.ps1 gemini -Global        # global (~/.gemini)
  ./install.ps1 --list                # daftar platform + tujuan
  ./install.ps1 --dry-run claude      # rencana, tanpa mengubah apa pun
  ./install.ps1 --uninstall claude    # copot pemasangan
#>
[CmdletBinding()]
param(
  [Parameter(ValueFromRemainingArguments = $true)] [string[]]$TargetArgs = @(),
  [Alias('Global')] [switch]$GlobalSwitch,
  [switch]$List,
  [switch]$Uninstall,
  [switch]$DryRun,
  [switch]$Repair
)

$ErrorActionPreference = 'Stop'
$Pkg = Split-Path -Parent $MyInvocation.MyCommand.Path

# dukung gaya bash: --list / --dry-run / --uninstall / --global
if ($TargetArgs -contains '--list') { $List = $true }
if ($TargetArgs -contains '--dry-run') { $DryRun = $true }
if ($TargetArgs -contains '--uninstall') { $Uninstall = $true }
if ($TargetArgs -contains '--global') { $GlobalSwitch = $true }

$script:isGlobal = $GlobalSwitch.IsPresent
$PlatformList = @('claude','chatgpt','gemini','antigravity','codex','cursor','windsurf','aider','cline','roo','opencode','copilot','trae','qwen','jetbrains','devin')
$Targets = @($TargetArgs | Where-Object { $_ -notmatch '^--?' })

function Say($m) { Write-Host $m }
function SayOK($m) { Write-Host "OK  $m" -ForegroundColor Green }
function SaySkip($m) { Write-Host "--  $m" -ForegroundColor Yellow }

# Salin folder SAMBIL melewati node_modules, .git, dan out (sama seperti --exclude di install.sh).
# Penting: jangan menyalin dulu lalu menghapus — template/node_modules bisa ~1 GB.
function Copy-Tree($src, $dst) {
  New-Item -ItemType Directory -Force -Path $dst | Out-Null
  foreach ($item in Get-ChildItem -LiteralPath $src -Force) {
    if ($item.PSIsContainer) {
      if ($item.Name -in @('node_modules', '.git', 'out')) { continue }
      Copy-Tree $item.FullName (Join-Path $dst $item.Name)
    } else {
      Copy-Item -LiteralPath $item.FullName -Destination (Join-Path $dst $item.Name) -Force
    }
  }
}

function Copy-Template($dstDir) {
  if (Test-Path (Join-Path $dstDir 'template/package.json')) { SaySkip 'template/ sudah ada, dilewati'; return }
  Copy-Tree (Join-Path $Pkg 'template') (Join-Path $dstDir 'template')
  Say '     template/ disalin'
}

function Describe($t) {
  $home_ = $HOME
  $pwd_ = (Get-Location).Path
  switch ($t) {
    'claude'      { "$home_\.claude\skills\kartun-3d  (seluruh paket + template/)" }
    'gemini'      { if ($script:isGlobal) { "$home_\.gemini\GEMINI.md" } else { "$pwd_\GEMINI.md + template/" } }
    'antigravity' { if ($script:isGlobal) { "$home_\.gemini\config\rules\kartun-3d.md" } else { "$pwd_\AGENTS.md + .agents\rules\kartun-3d.md + template/" } }
    'codex'       { if ($script:isGlobal) { "$home_\.codex\AGENTS.md" } else { "$pwd_\AGENTS.md + template/" } }
    'cursor'      { "$pwd_\.cursor\rules\kartun-3d.mdc" }
    'windsurf'    { if ($script:isGlobal) { "$home_\.codeium\windsurf\memories\global_rules.md (pointer)" } else { "$pwd_\.devin\rules\kartun-3d.md + template/" } }
    'aider'       { "$pwd_\CONVENTIONS.md + .aider.conf.yml + template/" }
    'cline'       { "$pwd_\.clinerules + template/" }
    'roo'         { "$pwd_\.roo\rules\kartun-3d.md + template/" }
    'opencode'    { if ($script:isGlobal) { "$home_\.config\opencode\AGENTS.md" } else { "$pwd_\AGENTS.md + template/" } }
    'copilot'     { if ($script:isGlobal) { "$home_\.copilot\copilot-instructions.md" } else { "$pwd_\.github\copilot-instructions.md + template/" } }
    'trae'        { "$pwd_\.trae\rules\kartun-3d.md + template/" }
    'qwen'        { if ($script:isGlobal) { "$home_\.qwen\QWEN.md" } else { "$pwd_\QWEN.md + template/" } }
    'jetbrains'   { "$pwd_\.aiassistant\rules\kartun-3d.md + AGENTS.md + template/" }
    'devin'       { "$pwd_\.devin\rules\kartun-3d.md + template/" }
    'chatgpt'     { '(tanpa instalasi — lihat platforms/chatgpt/README.md)' }
    default       { '?' }
  }
}

if ($List) {
  Say 'Platform yang didukung:'
  foreach ($t in $PlatformList) { '  {0,-12} {1}' -f $t, (Describe $t) }
  return
}

if ($Targets.Count -eq 0 -or $Targets -contains 'semua') {
  $Targets = @('claude','gemini','antigravity','codex','cursor','windsurf','aider','cline','roo','opencode','copilot','trae','qwen','jetbrains','devin')
  $script:isAll = $true
} else { $script:isAll = $false }

if ($DryRun) {
  Say 'Rencana pemasangan (dry-run — tidak ada yang diubah):'
  foreach ($t in $Targets) { '  {0,-12} {1}' -f $t, (Describe $t) }
  return
}

function Install-Claude {
  $dst = Join-Path $HOME '.claude\skills\kartun-3d'
  if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
  Copy-Tree $Pkg $dst
  SayOK "Claude Code  -> $dst"
}
function Install-Gemini {
  if ($script:isGlobal) { Copy-Item (Join-Path $Pkg 'platforms\gemini\GEMINI.md') (Join-Path $HOME '.gemini\GEMINI.md') -Force; SayOK 'Gemini CLI   -> global' }
  else { Copy-Item (Join-Path $Pkg 'platforms\gemini\GEMINI.md') 'GEMINI.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Gemini CLI   -> .\GEMINI.md' }
}
function Install-Antigravity {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.gemini\config\rules') | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\antigravity\.agents\rules\kartun-3d.md') (Join-Path $HOME '.gemini\config\rules\kartun-3d.md') -Force; SayOK 'Antigravity  -> global' }
  else { Copy-Item (Join-Path $Pkg 'platforms\antigravity\AGENTS.md') 'AGENTS.md' -Force; New-Item -ItemType Directory -Force -Path '.agents\rules' | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\antigravity\.agents\rules\kartun-3d.md') '.agents\rules\kartun-3d.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Antigravity  -> .\AGENTS.md + .agents\rules' }
}
function Install-Codex {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.codex') | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\codex\AGENTS.md') (Join-Path $HOME '.codex\AGENTS.md') -Force; SayOK 'Codex        -> global' }
  else { Copy-Item (Join-Path $Pkg 'platforms\codex\AGENTS.md') 'AGENTS.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Codex        -> .\AGENTS.md' }
}
function Install-Cursor {
  if ($script:isGlobal) { SaySkip 'Cursor tidak punya aturan global; pasang per-proyek (tanpa -Global).'; return }
  New-Item -ItemType Directory -Force -Path '.cursor\rules' | Out-Null
  Copy-Item (Join-Path $Pkg 'platforms\cursor\kartun-3d.mdc') '.cursor\rules\kartun-3d.mdc' -Force
  SayOK 'Cursor       -> .cursor\rules\kartun-3d.mdc'
}
function Install-Windsurf {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.codeium\windsurf\memories') | Out-Null; 'Kartun 3D — global Windsurf dibatasi 6.000 char; pasang per-proyek saja.' | Set-Content (Join-Path $HOME '.codeium\windsurf\memories\global_rules.md') -Encoding utf8; SayOK 'Windsurf     -> pointer global' }
  else { New-Item -ItemType Directory -Force -Path '.devin\rules' | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\windsurf\rules\kartun-3d.md') '.devin\rules\kartun-3d.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Windsurf     -> .devin\rules' }
}
function Install-Aider {
  Copy-Item (Join-Path $Pkg 'platforms\aider\CONVENTIONS.md') 'CONVENTIONS.md' -Force
  if (Test-Path '.aider.conf.yml') { SaySkip '.aider.conf.yml sudah ada — tambahkan:  read: [CONVENTIONS.md]' }
  else { 'read: [CONVENTIONS.md]' | Set-Content '.aider.conf.yml' -Encoding utf8; Say '     .aider.conf.yml dibuat' }
  Copy-Template (Get-Location).Path
  SayOK 'Aider        -> .\CONVENTIONS.md'
}
function Install-Cline { Copy-Item (Join-Path $Pkg 'platforms\cline\clinerules.md') '.clinerules' -Force; Copy-Template (Get-Location).Path; SayOK 'Cline        -> .\.clinerules' }
function Install-Roo { New-Item -ItemType Directory -Force -Path '.roo\rules' | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\cline\clinerules.md') '.roo\rules\kartun-3d.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Roo Code     -> .roo\rules' }
function Install-OpenCode {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.config\opencode') | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\opencode\AGENTS.md') (Join-Path $HOME '.config\opencode\AGENTS.md') -Force; SayOK 'OpenCode     -> global' }
  else { Copy-Item (Join-Path $Pkg 'platforms\opencode\AGENTS.md') 'AGENTS.md' -Force; Copy-Template (Get-Location).Path; SayOK 'OpenCode     -> .\AGENTS.md' }
}

function Install-Copilot {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.copilot') | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\copilot\copilot-instructions.md') (Join-Path $HOME '.copilot\copilot-instructions.md') -Force; SayOK 'Copilot      -> ~\.copilot\copilot-instructions.md (global)'; return }
  New-Item -ItemType Directory -Force -Path '.github' | Out-Null
  Copy-Item (Join-Path $Pkg 'platforms\copilot\copilot-instructions.md') '.github\copilot-instructions.md' -Force
  Copy-Template (Get-Location).Path
  SayOK 'Copilot      -> .github\copilot-instructions.md'
}
function Install-Trae { New-Item -ItemType Directory -Force -Path '.trae\rules' | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\trae\rules\kartun-3d.md') '.trae\rules\kartun-3d.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Trae         -> .trae\rules\kartun-3d.md' }
function Install-Qwen {
  if ($script:isGlobal) { New-Item -ItemType Directory -Force -Path (Join-Path $HOME '.qwen') | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\qwen\QWEN.md') (Join-Path $HOME '.qwen\QWEN.md') -Force; SayOK 'Qwen Code    -> ~\.qwen\QWEN.md (global)'; return }
  Copy-Item (Join-Path $Pkg 'platforms\qwen\QWEN.md') 'QWEN.md' -Force
  Copy-Template (Get-Location).Path
  SayOK 'Qwen Code    -> QWEN.md'
}
function Install-JetBrains {
  New-Item -ItemType Directory -Force -Path '.aiassistant\rules' | Out-Null
  Copy-Item (Join-Path $Pkg 'platforms\jetbrains\rules\kartun-3d.md') '.aiassistant\rules\kartun-3d.md' -Force
  Copy-Item (Join-Path $Pkg 'platforms\opencode\AGENTS.md') 'AGENTS.md' -Force
  Copy-Template (Get-Location).Path
  SayOK 'JetBrains    -> .aiassistant\rules\kartun-3d.md + AGENTS.md'
}
function Install-Devin { New-Item -ItemType Directory -Force -Path '.devin\rules' | Out-Null; Copy-Item (Join-Path $Pkg 'platforms\devin\rules\kartun-3d.md') '.devin\rules\kartun-3d.md' -Force; Copy-Template (Get-Location).Path; SayOK 'Devin        -> .devin\rules\kartun-3d.md' }

if ($Uninstall) {
  foreach ($t in $Targets) {
    switch ($t) {
      'claude'      { Remove-Item (Join-Path $HOME '.claude\skills\kartun-3d') -Recurse -Force -ErrorAction SilentlyContinue }
      'gemini'      { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.gemini\GEMINI.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item 'GEMINI.md' -Force -ErrorAction SilentlyContinue } }
      'antigravity' { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.gemini\config\rules\kartun-3d.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item '.agents\rules\kartun-3d.md' -Force -ErrorAction SilentlyContinue } }
      'codex'       { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.codex\AGENTS.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item 'AGENTS.md' -Force -ErrorAction SilentlyContinue } }
      'cursor'      { Remove-Item '.cursor\rules\kartun-3d.mdc' -Force -ErrorAction SilentlyContinue }
      'windsurf'    { Remove-Item '.devin\rules\kartun-3d.md' -Force -ErrorAction SilentlyContinue; Remove-Item (Join-Path $HOME '.codeium\windsurf\memories\global_rules.md') -Force -ErrorAction SilentlyContinue }
      'aider'       { Remove-Item 'CONVENTIONS.md', '.aider.conf.yml' -Force -ErrorAction SilentlyContinue }
      'cline'       { Remove-Item '.clinerules' -Force -ErrorAction SilentlyContinue }
      'roo'         { Remove-Item '.roo\rules\kartun-3d.md' -Force -ErrorAction SilentlyContinue }
      'opencode'    { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.config\opencode\AGENTS.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item 'AGENTS.md' -Force -ErrorAction SilentlyContinue } }
      'copilot'     { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.copilot\copilot-instructions.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item '.github\copilot-instructions.md' -Force -ErrorAction SilentlyContinue } }
      'trae'        { Remove-Item '.trae\rules\kartun-3d.md' -Force -ErrorAction SilentlyContinue }
      'qwen'        { if ($script:isGlobal) { Remove-Item (Join-Path $HOME '.qwen\QWEN.md') -Force -ErrorAction SilentlyContinue } else { Remove-Item 'QWEN.md' -Force -ErrorAction SilentlyContinue } }
      'jetbrains'   { Remove-Item '.aiassistant\rules\kartun-3d.md', 'AGENTS.md' -Force -ErrorAction SilentlyContinue }
      'devin'       { Remove-Item '.devin\rules\kartun-3d.md' -Force -ErrorAction SilentlyContinue }
    }
    Say "  dicopot: $t"
  }
  Say 'Selesai. (template/ sengaja dibiarkan — hapus manual kalau mau.)'
  return
}

if ($Repair) {
  # Pasang ulang berkas aturan (ditimpa). template/ TIDAK dihapus: isinya bisa berisi naskah & hasil kerjamu.
  Say 'Memperbaiki: berkas aturan dipasang ulang; template/ tetap dibiarkan.'
}

$map = @{
  'claude' = { Install-Claude }; 'gemini' = { Install-Gemini }; 'antigravity' = { Install-Antigravity }
  'codex' = { Install-Codex }; 'cursor' = { Install-Cursor }; 'windsurf' = { Install-Windsurf }
  'aider' = { Install-Aider }; 'cline' = { Install-Cline }; 'roo' = { Install-Roo }; 'opencode' = { Install-OpenCode }
  'copilot' = { Install-Copilot }; 'trae' = { Install-Trae }; 'qwen' = { Install-Qwen }
  'jetbrains' = { Install-JetBrains }; 'devin' = { Install-Devin }
}
foreach ($t in $Targets) {
  if ($t -eq 'chatgpt') { SaySkip "ChatGPT tidak bisa di-'install'. Buka platforms/chatgpt/README.md"; continue }
  if (-not $map.ContainsKey($t)) { Say "target tidak dikenal: $t (coba ./install.ps1 --list)"; exit 1 }
  & $map[$t]
}
Say 'Selesai. Prasyarat: Node.js 20+ dan ffmpeg.'
