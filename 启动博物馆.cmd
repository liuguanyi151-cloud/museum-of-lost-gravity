@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js 22.12+ first. & pause & exit /b 1)
if not exist dist\index.html (call npm ci && call npm run build)
if /I "%~1"=="--no-open" (
  node serve.mjs --no-open
) else (
  node serve.mjs
)
if errorlevel 1 pause
