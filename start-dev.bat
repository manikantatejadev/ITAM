@echo off
setlocal
cd /d "%~dp0backend"

if not exist "node_modules\express" (
  echo Installing backend dependencies...
  call npm install
)

echo.
echo   Progience IT Asset Management
echo   -----------------------------
echo   Starting API + web app on http://localhost:5001
echo   Demo login: admin@progience.com / progience123
echo.

start "Progience ITAM Server" cmd /k node server.js
timeout /t 2 >nul
start "" http://localhost:5001

echo   Server window opened. Close it to stop the app.
