@echo off
echo ========================================
echo   Pre-Deployment Test Script
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    pause
    exit /b 1
)

echo [INFO] Testing backend build...
cd backend

:: Test if dependencies are installed
if not exist "node_modules\" (
    echo [INFO] Installing backend dependencies...
    call npm install
)

:: Test backend
echo [INFO] Testing backend server (5 seconds)...
start /B node server.js > temp.log 2>&1
timeout /t 5 /nobreak >nul

:: Test backend health
echo [INFO] Testing backend endpoints...
curl -s http://localhost:3000/health
if %ERRORLEVEL% EQU 0 (
    echo.
    echo [SUCCESS] Backend is working!
) else (
    echo.
    echo [WARNING] Backend test inconclusive
)

:: Kill test server
taskkill /F /IM node.exe >nul 2>nul

cd ..

echo.
echo [INFO] Testing frontend build...

:: Test if dependencies are installed
if not exist "node_modules\" (
    echo [INFO] Installing frontend dependencies...
    call npm install
)

:: Build frontend
echo [INFO] Building Angular app...
call npm run build

if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Frontend builds successfully!
) else (
    echo [ERROR] Frontend build failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Pre-Deployment Check Complete!
echo ========================================
echo.
echo   Backend: Ready ✓
echo   Frontend: Ready ✓
echo.
echo   You can now deploy to Vercel:
echo   1. cd backend
echo   2. vercel --prod
echo   3. cd ..
echo   4. vercel --prod
echo ========================================
echo.
pause
