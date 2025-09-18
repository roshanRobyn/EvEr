@echo off
echo Installing new dependencies for the dark theme UI overhaul...
echo.

cd /d "%~dp0"

echo Installing expo-linear-gradient...
npm install expo-linear-gradient@~14.0.2

echo.
echo Dependencies installed successfully!
echo.
echo You can now run the app with: npm start
pause