@echo off
title EtherCert V2 Launcher
cd /d "%~dp0"

echo Starting EtherCert V2...

if not exist "node_modules" (
    echo Please run npm ci first.
    pause
    exit /b 1
)

netstat -ano | findstr ":8545 " | findstr "LISTENING" >nul

if errorlevel 1 (
    start "EtherCert Ganache" cmd /k npx ganache --database.dbPath ganache-data --wallet.deterministic --wallet.defaultBalance 1000 --server.host 127.0.0.1 --server.port 8545 --chain.chainId 1337
    timeout /t 10 /nobreak >nul
)

start "" "index.html"
exit /b