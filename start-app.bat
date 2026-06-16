@echo off
echo ========================================
echo   E-Commerce Application Starter
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [INFO] Node.js detected: 
node --version
echo.

:: Ask user which backend to use
echo Which backend do you want to use?
echo 1. Node.js Backend (Recommended)
echo 2. JSON Server (Quick Start)
echo.
set /p choice="Enter your choice (1 or 2): "

if "%choice%"=="1" goto nodejs_backend
if "%choice%"=="2" goto json_server
echo Invalid choice! Please run the script again.
pause
exit /b 1

:nodejs_backend
echo.
echo ========================================
echo   Starting Node.js Backend
echo ========================================
echo.

:: Check if backend dependencies are installed
if not exist "backend\node_modules\" (
    echo [INFO] Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

:: Check if frontend dependencies are installed
if not exist "node_modules\" (
    echo [INFO] Installing frontend dependencies...
    call npm install
)

:: Start backend in a new window
echo [INFO] Starting backend server on http://localhost:3000
start "E-Commerce Backend" cmd /k "cd backend && npm run dev"

:: Wait a moment for backend to start
timeout /t 3 /nobreak >nul

:: Start frontend
echo [INFO] Starting frontend on http://localhost:4200
start "E-Commerce Frontend" cmd /k "npm start"

echo.
echo ========================================
echo   Application Started!
echo ========================================
echo   Backend:  http://localhost:3000
echo   Frontend: http://localhost:4200
echo ========================================
echo.
echo Press any key to stop all servers...
pause >nul

:: Close all server windows
taskkill /FI "WindowTitle eq E-Commerce Backend*" /F >nul 2>nul
taskkill /FI "WindowTitle eq E-Commerce Frontend*" /F >nul 2>nul
echo Servers stopped.
exit /b 0

:json_server
echo.
echo ========================================
echo   Starting JSON Server Backend
echo ========================================
echo.

:: Check if json-server is installed globally
where json-server >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] json-server is not installed globally.
    echo Installing json-server...
    call npm install -g json-server
)

:: Check if frontend dependencies are installed
if not exist "node_modules\" (
    echo [INFO] Installing frontend dependencies...
    call npm install
)

:: Start json-server in a new window
echo [INFO] Starting JSON server on http://localhost:3000
start "E-Commerce JSON Server" cmd /k "json-server --watch db.json --port 3000"

:: Wait a moment for backend to start
timeout /t 3 /nobreak >nul

:: Start frontend
echo [INFO] Starting frontend on http://localhost:4200
start "E-Commerce Frontend" cmd /k "npm start"

echo.
echo ========================================
echo   Application Started!
echo ========================================
echo   Backend:  http://localhost:3000
echo   Frontend: http://localhost:4200
echo ========================================
echo.
echo Press any key to stop all servers...
pause >nul

:: Close all server windows
taskkill /FI "WindowTitle eq E-Commerce JSON Server*" /F >nul 2>nul
taskkill /FI "WindowTitle eq E-Commerce Frontend*" /F >nul 2>nul
echo Servers stopped.
exit /b 0
