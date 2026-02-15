@echo off
echo ========================================
echo   SkillSwap Live - Quick Test Launcher
echo ========================================
echo.

echo Checking prerequisites...
echo.

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found: 
node --version

REM Check Python (optional)
python --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Python not found - Analytics service won't run
) else (
    echo [OK] Python found:
    python --version
)

echo.
echo ========================================
echo   Installing Dependencies...
echo ========================================
echo.

REM Install root dependencies
echo Installing root dependencies...
call npm install

REM Install shared packages
echo Installing shared packages...
cd shared/types
call npm install
cd ../..

cd shared/common
call npm install
cd ../..

echo.
echo ========================================
echo   Available Test Options
echo ========================================
echo.
echo 1. Test API Gateway (Port 3000)
echo 2. Test User Service (Port 3001)
echo 3. Test Payment Service (Port 3004)
echo 4. Test Notification Service (Port 3005)
echo 5. Test Analytics Service - Python (Port 3006)
echo 6. Test Frontend (Port 3001)
echo 7. Full System Test (All services)
echo.

set /p choice="Enter your choice (1-7): "

if "%choice%"=="1" goto gateway
if "%choice%"=="2" goto user
if "%choice%"=="3" goto payment
if "%choice%"=="4" goto notification
if "%choice%"=="5" goto analytics
if "%choice%"=="6" goto frontend
if "%choice%"=="7" goto full

:gateway
echo.
echo Starting API Gateway...
cd services/api-gateway
call npm install
call npm run dev
goto end

:user
echo.
echo Starting User Service...
cd services/user-service
call npm install
call npm run dev
goto end

:payment
echo.
echo Starting Payment Service...
cd services/payment-service
call npm install
call npm run dev
goto end

:notification
echo.
echo Starting Notification Service...
cd services/notification-service
call npm install
call npm run dev
goto end

:analytics
echo.
echo Starting Analytics Service (Python)...
cd services/analytics-service
pip install -r requirements.txt
python main.py
goto end

:frontend
echo.
echo Starting Frontend...
cd frontend/web
call npm install
call npm run dev
goto end

:full
echo.
echo [INFO] For full system test, please use Docker Compose:
echo   docker-compose up
echo.
echo Or manually start each service in separate terminals
pause
goto end

:end
echo.
echo ========================================
echo   Service stopped
echo ========================================
pause
