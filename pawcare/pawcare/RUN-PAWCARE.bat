@echo off
setlocal
cd /d "%~dp0"
title PAWCARE - Local Laravel Server

if not exist "runtime\php.exe" (
  echo ======================================================
  echo  PAWCARE FIRST-TIME SETUP
  echo  PHP 8.4 will be downloaded once. No XAMPP required.
  echo ======================================================
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0SETUP-PAWCARE.ps1"
  if errorlevel 1 (
    echo.
    echo SETUP FAILED. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

set "PHP=%~dp0runtime\php.exe"
"%PHP%" -v >nul 2>&1
if errorlevel 1 (
  echo PHP could not start. Install Microsoft Visual C++ 2015-2022 x64 Redistributable and try again.
  pause
  exit /b 1
)

"%PHP%" -m | findstr /i "mbstring pdo_sqlite sqlite3 openssl fileinfo" > "%TEMP%\pawcare_phpmods.txt"
findstr /i "mbstring" "%TEMP%\pawcare_phpmods.txt" >nul || (echo PHP mbstring extension is missing. Check runtime\php.ini.& pause & exit /b 1)
findstr /i "pdo_sqlite" "%TEMP%\pawcare_phpmods.txt" >nul || (echo PHP pdo_sqlite extension is missing. Check runtime\php.ini.& pause & exit /b 1)

if not exist ".env" (
  copy ".env.example" ".env" >nul
  "%PHP%" artisan key:generate --force
)
if not exist "database\database.sqlite" type nul > "database\database.sqlite"

if not exist ".pawcare-installed" (
  echo Creating PAWCARE SQL tables and loading demo data...
  "%PHP%" artisan migrate:fresh --seed --force
  if errorlevel 1 (
    echo.
    echo DATABASE SETUP FAILED. See the error above.
    pause
    exit /b 1
  )
  echo ready>".pawcare-installed"
) else (
  "%PHP%" artisan migrate --force
  if errorlevel 1 (
    echo Database update failed. See the error above.
    pause
    exit /b 1
  )
)

start /b "" "%PHP%" artisan serve --host=127.0.0.1 --port=8000
powershell -NoProfile -Command "$ready=$false; for($i=0; $i -lt 30; $i++){ try{$c=New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1',8000); $c.Close(); $ready=$true; break}catch{Start-Sleep -Seconds 1} }; if(-not $ready){exit 1}"
if errorlevel 1 (
  echo Laravel server did not start. Check storage\logs\laravel.log.
  pause
  exit /b 1
)
start "" http://127.0.0.1:8000
echo.
echo PAWCARE is running at http://127.0.0.1:8000
echo Keep this black window open while using PAWCARE.
echo Press CTRL+C here to stop the server.
echo.
pause
