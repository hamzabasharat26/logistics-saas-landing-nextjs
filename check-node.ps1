# DockTrack - Node.js Version Checker

Write-Host ""
Write-Host "=========================================="
Write-Host "  DockTrack - Node.js Version Checker"
Write-Host "=========================================="
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "Current Node.js version: $nodeVersion" -ForegroundColor Cyan
    Write-Host ""
    
    # Extract major version
    $versionNumber = $nodeVersion -replace 'v', ''
    $majorVersion = [int]($versionNumber -split '\.')[0]
    
    # Check if version is 20 or higher
    if ($majorVersion -ge 20) {
        Write-Host "[SUCCESS] Node.js version is compatible! (>=20.9.0)" -ForegroundColor Green
        Write-Host ""
        Write-Host "You can now run:" -ForegroundColor Yellow
        Write-Host "  npm install"
        Write-Host "  npm run dev"
        Write-Host ""
    } else {
        Write-Host "[ERROR] Node.js version is too old!" -ForegroundColor Red
        Write-Host ""
        Write-Host "Required: Node.js >= 20.9.0" -ForegroundColor Yellow
        Write-Host "Current:  $nodeVersion" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Please upgrade Node.js:" -ForegroundColor Cyan
        Write-Host "  1. Visit: https://nodejs.org/"
        Write-Host "  2. Download Node.js 20 LTS"
        Write-Host "  3. Install and restart PowerShell"
        Write-Host ""
        Write-Host "Or see NODE_UPGRADE.md for detailed instructions" -ForegroundColor Cyan
        Write-Host ""
    }
    
    # Show npm version
    $npmVersion = npm --version
    Write-Host "npm version: v$npmVersion" -ForegroundColor Cyan
    
} catch {
    Write-Host "[ERROR] Node.js is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js 20+ from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host ""
Write-Host "=========================================="
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
