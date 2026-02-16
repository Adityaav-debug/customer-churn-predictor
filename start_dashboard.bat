@echo off
setlocal
cd /d %~dp0

echo ========================================
echo   ChurnGuard Analytics Dashboard ⚡
echo ========================================
echo.

:: Check for virtual environment
if exist .venv\Scripts\python.exe (
    set PYTHON_EXE=.venv\Scripts\python.exe
    echo Status: Using virtual environment
) else (
    set PYTHON_EXE=python
    echo Status: Virtual environment not found, using system Python
)

echo Port: 5000
echo.
echo 🚀 Starting backend server...
echo.
echo Once started, open: http://127.0.0.1:5000
echo.
echo ========================================
echo.

%PYTHON_EXE% analytics.py

pause
