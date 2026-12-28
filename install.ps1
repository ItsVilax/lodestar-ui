# Lodestar UI installer for Windows PowerShell 5.1+. No Node.js required.
#
#   irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
#
# For flags, download this file and run it, or use the Node CLI:
#   .\install.ps1 --harness claude-code,codex,dsh
#   .\install.ps1 --project --harness opencode
#   .\install.ps1 --dir .\my-skills --dry-run
#
# You can also preset options through environment variables when using "irm | iex":
#   $env:LODESTAR_HARNESS='claude-code,dsh'; irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
$ErrorActionPreference = 'Stop'

$Repo = 'ItsVilax/lodestar-ui'
$Branch = 'main'
$Skill = 'lodestar-ui'
$ArchiveUrl = "https://github.com/$Repo/archive/refs/heads/$Branch.zip"

function Show-Usage {
    @'
Lodestar UI installer - installs the lodestar-ui Agent Skill.

Usage: install.ps1 [options]

Options:
  -a, --harness <list>   Comma-separated harness ids, or "all" (default: all)
  -g, --global           Install for the current user (default)
  -p, --project          Install into the current project instead
      --dir <dir>        Extra custom skills directory (repeatable)
      --dry-run          Show what would change without writing files
  -h, --help             Show this help

Harnesses:
  claude-code, codex, opencode, antigravity, dsh, hermes, agents
  Aliases: claude, openai, google, deepseek, deepseek-harness, hermes-agent, universal, generic
  "all" installs: claude-code, codex, opencode, antigravity, dsh, hermes, agents
'@ | Write-Host
}

$HarnessList = @()
$Project = $false
$DryRun = $false
$ExtraDirs = @()

# Environment-variable defaults (useful with "irm ... | iex").
if ($env:LODESTAR_HARNESS) { $HarnessList += $env:LODESTAR_HARNESS }
if ($env:LODESTAR_PROJECT -and $env:LODESTAR_PROJECT -notin @('0', 'false', 'False')) { $Project = $true }
if ($env:LODESTAR_DRY_RUN -and $env:LODESTAR_DRY_RUN -notin @('0', 'false', 'False')) { $DryRun = $true }
if ($env:LODESTAR_DIR) { $ExtraDirs += $env:LODESTAR_DIR }

$i = 0
while ($i -lt $args.Count) {
    $a = [string]$args[$i]
    if ($a -in @('-a', '--harness')) {
        if ($i + 1 -ge $args.Count) { throw "Option $a needs a value" }
        $HarnessList += [string]$args[$i + 1]
        $i += 2
    } elseif ($a -like '--harness=*') {
        $HarnessList += $a.Substring('--harness='.Length)
        $i += 1
    } elseif ($a -in @('-g', '--global')) {
        $Project = $false
        $i += 1
    } elseif ($a -in @('-p', '--project')) {
        $Project = $true
        $i += 1
    } elseif ($a -eq '--dir') {
        if ($i + 1 -ge $args.Count) { throw 'Option --dir needs a value' }
        $ExtraDirs += [string]$args[$i + 1]
        $i += 2
    } elseif ($a -like '--dir=*') {
        $ExtraDirs += $a.Substring('--dir='.Length)
        $i += 1
    } elseif ($a -eq '--dry-run') {
        $DryRun = $true
        $i += 1
    } elseif ($a -in @('-h', '--help')) {
        Show-Usage
        return
    } elseif ($a -in @('-v', '--version')) {
        Write-Host "lodestar-ui (latest $Branch)"
        return
    } else {
        throw "Unknown option: $a. Run with --help."
    }
}

$Aliases = @{
    'claude' = 'claude-code'; 'claude-code' = 'claude-code'; 'codex' = 'codex'; 'openai' = 'codex';
    'opencode' = 'opencode'; 'antigravity' = 'antigravity'; 'antigravity-cli' = 'antigravity'; 'google' = 'antigravity';
    'dsh' = 'dsh'; 'deepseek' = 'dsh'; 'deepseek-harness' = 'dsh'; 'hermes' = 'hermes'; 'hermes-agent' = 'hermes';
    'agents' = 'agents'; 'universal' = 'agents'; 'generic' = 'agents'
}
$Defaults = @('claude-code', 'codex', 'opencode', 'antigravity', 'dsh', 'hermes', 'agents')
$Labels = @{
    'claude-code' = 'Claude Code'; 'codex' = 'OpenAI Codex'; 'opencode' = 'OpenCode';
    'antigravity' = 'Google Antigravity'; 'dsh' = 'DeepSeek Harness (DSH)'; 'hermes' = 'Hermes Agent';
    'agents' = 'Universal Agent Skills (.agents)'
}
$Ids = New-Object System.Collections.Generic.List[string]
function Add-Id([string]$Id) { if (-not $Ids.Contains($Id)) { $Ids.Add($Id) } }

$Requested = @()
foreach ($h in $HarnessList) { foreach ($p in ([string]$h).ToLowerInvariant().Split(',')) { $t = $p.Trim(); if ($t) { $Requested += $t } } }
if ($Requested.Count -eq 0) { $Requested = @('all') }
foreach ($raw in $Requested) {
    if ($raw -eq 'all' -or $raw -eq '*') {
        foreach ($d in $Defaults) { Add-Id $d }
    } else {
        if (-not $Aliases.ContainsKey($raw)) {
            throw "Unknown harness '$raw'. Supported: claude-code, codex, opencode, antigravity, dsh, hermes, agents (or all)."
        }
        Add-Id $Aliases[$raw]
    }
}

function Get-RelativePaths([string]$Id) {
    switch ($Id) {
        'claude-code' { return @('.claude/skills') }
        'codex' { return @('.agents/skills') }
        'opencode' { if ($Project) { return @('.opencode/skills') } else { return @('.config/opencode/skills') } }
        'antigravity' { if ($Project) { return @('.agents/skills') } else { return @('.gemini/config/skills') } }
        'dsh' { return @('.dsh/skills') }
        'hermes' { if ($Project) { return @('.agents/skills'); } else { return @('.hermes/skills') } }
        'agents' { return @('.agents/skills') }
    }
}

$Tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("lodestar-ui-" + [guid]::NewGuid().ToString('N'))
$Src = $null
try {
    if (-not $DryRun) {
        New-Item -ItemType Directory -Path $Tmp -Force | Out-Null
        $Zip = Join-Path $Tmp 'repo.zip'
        Write-Host "Downloading Lodestar UI ($Branch)..."
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri $ArchiveUrl -OutFile $Zip -UseBasicParsing
        Expand-Archive -Path $Zip -DestinationPath $Tmp -Force
        $Src = Join-Path $Tmp "lodestar-ui-$Branch/skills/$Skill"
        if (-not (Test-Path (Join-Path $Src 'SKILL.md'))) { throw 'Downloaded archive does not contain skills/lodestar-ui/SKILL.md' }
    }

    $Base = if ($Project) { (Get-Location).Path } else { $HOME }
    $Scope = if ($Project) { 'project' } else { 'global' }
    Write-Host "Lodestar UI -> $Scope install"

    $Seen = @{}
    $InstallOne = {
        param([string]$Dest, [string]$Label)
        $full = [System.IO.Path]::GetFullPath($Dest)
        $key = $full.ToLowerInvariant()
        if ($Seen.ContainsKey($key)) { return }
        $Seen[$key] = $true
        if ($DryRun) {
            Write-Host "  [dry-run] $Label -> $full"
            return
        }
        $parent = Split-Path -Parent $full
        if ($parent) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
        if (Test-Path -LiteralPath $full) { Remove-Item -LiteralPath $full -Recurse -Force }
        Copy-Item -LiteralPath $Src -Destination $full -Recurse -Force
        Write-Host "  [ok] $Label -> $full"
    }

    foreach ($id in $Ids) {
        foreach ($rel in (Get-RelativePaths $id)) {
            & $InstallOne (Join-Path (Join-Path $Base $rel) $Skill) $Labels[$id]
        }
    }

    foreach ($d in $ExtraDirs) {
        if (-not $d) { continue }
        $expanded = $d
        if ($expanded -eq '~') { $expanded = $HOME }
        elseif ($expanded.StartsWith('~/') -or $expanded.StartsWith('~\')) { $expanded = Join-Path $HOME $expanded.Substring(2) }
        if (-not [System.IO.Path]::IsPathRooted($expanded)) { $expanded = Join-Path (Get-Location).Path $expanded }
        & $InstallOne (Join-Path $expanded $Skill) 'Custom directory'
    }

    if ($DryRun) {
        Write-Host 'Dry run - nothing was written.'
    } else {
        Write-Host "Done. Start a new session in your harness and ask a design question, or invoke /$Skill."
    }
} finally {
    if (Test-Path -LiteralPath $Tmp) { Remove-Item -LiteralPath $Tmp -Recurse -Force -ErrorAction SilentlyContinue }
}
