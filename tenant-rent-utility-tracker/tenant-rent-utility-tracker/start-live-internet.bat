@echo off
title TenantPulse - Live Public Internet Tunnel
echo =============================================================
echo   TenantPulse - 1-Click Live Public Internet Tunnel
echo =============================================================
echo Generating a secure public HTTPS link for mobile phones...
echo (Works on 4G/5G mobile data anywhere in the world!)
echo.
echo Make sure your server (start-server.bat) is running on port 8080!
echo.
echo Connecting to public tunnel...
cmd /c npx --yes localtunnel --port 8080
pause
