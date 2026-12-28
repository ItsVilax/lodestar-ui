# Lodestar UI one-line installer (Windows PowerShell).
# Delegates to the Lodestar CLI via npx:
#   irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/main/install.ps1 | iex
# For custom flags use:
#   npx -y github:ItsVilax/lodestar-ui install --harness claude-code,codex
$ErrorActionPreference = 'Stop'

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error 'Lodestar UI installer requires Node.js 18+ - https://nodejs.org'
    return
}

$npx = if (Get-Command npx.cmd -ErrorAction SilentlyContinue) { 'npx.cmd' } else { 'npx' }

if ($args -and $args.Count -gt 0) {
    & $npx -y "github:ItsVilax/lodestar-ui" install @args
} else {
    & $npx -y "github:ItsVilax/lodestar-ui" install
}

if ($LASTEXITCODE -ne 0) {
    Write-Warning "Lodestar UI installer exited with code $LASTEXITCODE"
}
