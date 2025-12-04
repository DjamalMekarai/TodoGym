@echo off
echo ================================
echo TodoGym Project Setup
echo ================================
echo.

echo [1/4] Setting up Server...
cd server
if not exist node_modules (
    echo Installing server dependencies...
    call npm install
) else (
    echo Server dependencies already installed
)

if not exist .env (
    echo Creating server .env file...
    copy .env.example .env
    echo Please update server/.env with your MongoDB URI and JWT secret
) else (
    echo Server .env already exists
)

cd ..
echo.

echo [2/4] Setting up Client...
cd client
if not exist node_modules (
    echo Installing client dependencies...
    call npm install
) else (
    echo Client dependencies already installed
)

if not exist .env.local (
    echo Creating client .env.local file...
    copy .env.example .env.local
) else (
    echo Client .env.local already exists
)

cd ..
echo.

echo ================================
echo Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Update server/.env with your MongoDB URI
echo 2. Start MongoDB if running locally
echo 3. Run 'npm run dev' in server directory
echo 4. Run 'npm start' in client directory
echo.
echo Happy coding! 💪
pause
