@echo off
echo ====================================
echo SkillSwap Live - Quick Start Script
echo ====================================
echo.

echo Step 1: Starting infrastructure...
docker-compose up -d postgres mongodb redis rabbitmq

echo Waiting for services to initialize (20 seconds)...
timeout /t 20 /nobreak

echo.
echo Step 2: Running database migrations...
call npm run migrate

echo.
echo Step 3: Starting all services...
echo.
echo Choose deployment option:
echo 1) Docker (All services in containers)
echo 2) Development (Services run locally with hot reload)
echo.
set /p choice="Enter choice (1 or 2): "

if "%choice%"=="1" (
    echo Starting with Docker Compose...
    docker-compose --profile full up -d
    echo.
    echo ? All services started!
    echo.
    echo Access points:
    echo - Frontend: http://localhost:3001
    echo - API Gateway: http://localhost:3000
    echo - RabbitMQ Admin: http://localhost:15672 (guest/guest^)
) else (
    echo Starting in development mode...
    echo.
    echo Please open separate terminals and run:
    echo   npm run dev:user
    echo   npm run dev:payment
    echo   npm run dev:notification
    echo   npm run dev:gateway
    echo   npm run dev:frontend
)

echo.
echo ====================================
echo Setup complete!
echo ====================================
echo.
echo Read DEPLOYMENT.md for full documentation
pause
