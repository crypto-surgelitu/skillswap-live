@echo off
echo ========================================
echo   SkillSwap Live - Health Check
echo ========================================
echo.

echo Checking if services are running...
echo.

REM Check API Gateway
curl -s http://localhost:3000/health >nul 2>&1
if errorlevel 1 (
    echo [X] API Gateway (3000) - NOT RUNNING
) else (
    echo [OK] API Gateway (3000) - RUNNING
)

REM Check User Service
curl -s http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo [X] User Service (3001) - NOT RUNNING
) else (
    echo [OK] User Service (3001) - RUNNING
)

REM Check Matching Service
curl -s http://localhost:3002/health >nul 2>&1
if errorlevel 1 (
    echo [X] Matching Service (3002) - NOT RUNNING
) else (
    echo [OK] Matching Service (3002) - RUNNING
)

REM Check Session Service
curl -s http://localhost:3003/health >nul 2>&1
if errorlevel 1 (
    echo [X] Session Service (3003) - NOT RUNNING
) else (
    echo [OK] Session Service (3003) - RUNNING
)

REM Check Payment Service
curl -s http://localhost:3004/health >nul 2>&1
if errorlevel 1 (
    echo [X] Payment Service (3004) - NOT RUNNING
) else (
    echo [OK] Payment Service (3004) - RUNNING
)

REM Check Notification Service
curl -s http://localhost:3005/health >nul 2>&1
if errorlevel 1 (
    echo [X] Notification Service (3005) - NOT RUNNING
) else (
    echo [OK] Notification Service (3005) - RUNNING
)

REM Check Analytics Service
curl -s http://localhost:3006/health >nul 2>&1
if errorlevel 1 (
    echo [X] Analytics Service (3006) - NOT RUNNING
) else (
    echo [OK] Analytics Service (3006) - RUNNING
)

echo.
echo ========================================
pause
