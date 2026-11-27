@echo off
echo.
echo ==========================================
echo   DockTrack - Node.js Version Checker
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js 20+ from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Get Node.js version
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo Current Node.js version: %NODE_VERSION%
echo.

REM Extract major version (remove 'v' and get first part)
set NODE_VERSION_NUM=%NODE_VERSION:~1%
for /f "tokens=1 delims=." %%a in ("%NODE_VERSION_NUM%") do set NODE_MAJOR=%%a

REM Check if version is 20 or higher
if %NODE_MAJOR% GEQ 20 (
    echo [SUCCESS] Node.js version is compatible! ^(^>^=20.9.0^)
    echo.
    echo You can now run:
    echo   npm install
    echo   npm run dev
    echo.
) else (
    echo [ERROR] Node.js version is too old!
    echo.
    echo Required: Node.js ^>^= 20.9.0
    echo Current:  %NODE_VERSION%
    echo.
    echo Please upgrade Node.js:
    echo   1. Visit: https://nodejs.org/
    echo   2. Download Node.js 20 LTS
    echo   3. Install and restart terminal
    echo.
    echo Or see NODE_UPGRADE.md for detailed instructions
    echo.
)

REM Show npm version
echo.
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo npm version: v%NPM_VERSION%

echo.
echo ==========================================
echo.
pause
