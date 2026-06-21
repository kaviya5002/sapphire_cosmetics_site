@echo off
echo ========================================
echo    SAPPHIRE COSMETICS - STARTUP
echo ========================================
echo.

echo [1/4] Checking MongoDB connection...
cd backend
node test-mongo.js
if %errorlevel% neq 0 (
    echo ❌ MongoDB connection failed!
    echo Please check your .env file and MongoDB Atlas credentials.
    pause
    exit /b 1
)

echo.
echo [2/4] Starting Backend Server...
start "Sapphire Backend" cmd /k "node server.js"

echo.
echo [3/4] Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo [4/4] Starting Frontend (React)...
cd ..\reactcos
start "Sapphire Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo    🚀 SAPPHIRE COSMETICS STARTED!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Admin Login Credentials:
echo Email: admin@sapphire.com
echo Password: admin123
echo.
echo Press any key to close this window...
pause >nul