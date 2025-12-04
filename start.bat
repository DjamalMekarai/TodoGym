@echo off
echo ========================================
echo   TodoGym Pro - Quick Start Script
echo ========================================
echo.

echo Starting GraphQL Server...
echo.
start cmd /k "cd server && npm start"

timeout /t 3 /nobreak >nul

echo Starting React Client...
echo.
start cmd /k "cd client && npm start"

echo.
echo ========================================
echo   Both servers are starting...
echo   
echo   GraphQL Server: http://localhost:4000
echo   React Client:   http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this window...
pause >nul
