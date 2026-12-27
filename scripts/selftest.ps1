# Tes instalasi install.ps1 ke folder sementara (padanan scripts/selftest.sh).
# Jalankan: pwsh -NoProfile -File scripts/selftest.ps1   (juga dipakai CI Windows)
$ErrorActionPreference = 'Continue'
$pkg = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$psExe = (Get-Process -Id $PID).Path
$fail = 0
function Ok($c, $m) { if ($c) { Write-Host "  OK  $m" } else { Write-Host "  FAIL $m"; $script:fail++ } }
$base = Join-Path ([IO.Path]::GetTempPath()) ("ps-" + [guid]::NewGuid().ToString('N').Substring(0,8))
New-Item -ItemType Directory -Path $base | Out-Null
$realHome = $HOME
$env:HOME = Join-Path $base 'h'; New-Item -ItemType Directory -Path $env:HOME | Out-Null
$env:USERPROFILE = $env:HOME
$proj = Join-Path $base 'p'; New-Item -ItemType Directory -Path $proj | Out-Null
Set-Location $proj

Write-Host "== list =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" --list 2>&1 | Out-String
Ok ($out -match 'copilot') "--list memuat copilot"
Ok ($out -match 'devin') "--list memuat devin"

Write-Host "== dry-run =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" --dry-run devin 2>&1 | Out-String
Ok ($out -match 'devin') "dry-run devin"
Ok (-not (Test-Path (Join-Path $proj '.devin'))) "dry-run tidak menulis berkas"

Write-Host "== pasang per-proyek 5 platform baru =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" copilot trae qwen jetbrains devin 2>&1 | Out-String
Write-Host ($out -replace '(?m)^', '    ')
Ok (Test-Path '.github/copilot-instructions.md') "copilot"
Ok (Test-Path '.trae/rules/kartun-3d.md') "trae"
Ok (Test-Path 'QWEN.md') "qwen"
Ok (Test-Path '.aiassistant/rules/kartun-3d.md') "jetbrains rule"
Ok (Test-Path 'AGENTS.md') "jetbrains AGENTS.md"
Ok (Test-Path '.devin/rules/kartun-3d.md') "devin"
Ok (Test-Path 'template/package.json') "template disalin"

Write-Host "== pasang klasik + global =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" claude cline roo aider 2>&1 | Out-String
Ok (Test-Path '.clinerules') "cline"
Ok (Test-Path '.roo/rules/kartun-3d.md') "roo"
Ok (Test-Path 'CONVENTIONS.md') "aider"
Ok (Test-Path (Join-Path $env:HOME '.claude/skills/kartun-3d/SKILL.md')) "claude skill"
$out = & $psExe -NoProfile -File "$pkg/install.ps1" qwen copilot -Global 2>&1 | Out-String
Ok (Test-Path (Join-Path $env:HOME '.qwen/QWEN.md')) "qwen global"
Ok (Test-Path (Join-Path $env:HOME '.copilot/copilot-instructions.md')) "copilot global"

Write-Host "== uninstall & repair =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" --uninstall trae 2>&1 | Out-String
Ok (-not (Test-Path '.trae/rules/kartun-3d.md')) "uninstall trae"
$out = & $psExe -NoProfile -File "$pkg/install.ps1" -Repair qwen 2>&1 | Out-String
Ok (Test-Path 'QWEN.md') "repair qwen"
Ok (Test-Path 'template/package.json') "repair tidak menghapus template"

Write-Host "== platform tidak dikenal =="
$out = & $psExe -NoProfile -File "$pkg/install.ps1" bogus 2>&1 | Out-String
Ok ($out -match 'tidak dikenal') "target tidak dikenal ditolak"

Set-Location $realHome
Remove-Item $base -Recurse -Force
if ($fail -eq 0) { Write-Host "SEMUA TES PS LULUS" } else { Write-Host "$fail TES PS GAGAL" }
exit $fail
