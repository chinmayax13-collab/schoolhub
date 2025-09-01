@echo off
echo Setting up School Management System...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
echo.

echo Setting up Database...
call npx prisma generate
echo.

echo Installing Frontend Dependencies...
cd ../frontend
call npm install
echo.

echo Setup Complete!
echo.
echo To start the application:
echo 1. Backend: cd backend && npm run dev (runs on http://localhost:3000)
echo 2. Frontend: cd frontend && npm run dev (runs on http://localhost:5173)
echo.
echo Make sure to configure your .env file in the backend directory!
pause
