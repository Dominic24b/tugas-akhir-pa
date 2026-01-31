@echo off
echo ========================================
echo   Wasur Ekowisata Development Server
echo ========================================
echo.
echo Installing dependencies...
call npm install
echo.
echo Installing client dependencies...
cd client
call npm install
cd ..
echo.
echo Starting development servers...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
call npm run dev