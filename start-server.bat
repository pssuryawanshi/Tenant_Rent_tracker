@echo off
title TenantPulse - Localhost & Mobile Network Server
echo =============================================================
echo   TenantPulse - Multi-Device Tenant & Utility Tracker
echo =============================================================
echo Starting local server on all network interfaces...

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    node server.js
    goto end
)

where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Node.js not detected. Starting Python server on port 8080...
    start http://localhost:8080
    python -m http.server 8080 --bind 0.0.0.0
    goto end
)

echo Neither Node.js nor Python was found on PATH.
echo Opening index.html directly in browser...
start "" "%~dp0index.html"

:end
pause
