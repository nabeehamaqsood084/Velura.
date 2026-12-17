@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Install it from https://nodejs.org then run this again. & pause & exit /b)
if not exist node_modules call npm install || (echo Install failed. & pause & exit /b)
call npm run build || (echo Build failed. & pause & exit /b)
start "" http://localhost:5000
call npm start
pause
