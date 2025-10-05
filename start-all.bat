@echo off
REM === One-click launcher for Backend (Flask) and Frontend (React/Vite) ===
REM Expected structure (this script should sit next to both folders):
REM   ai-exam-backend/
REM   ai-exam-grading-showcase/

SETLOCAL ENABLEDELAYEDEXPANSION
cd /d %~dp0

IF NOT EXIST ai-exam-backend (
  echo [ERROR] Folder "ai-exam-backend" not found.
  pause
  exit /b 1
)
IF NOT EXIST ai-exam-grading-showcase (
  echo [ERROR] Folder "ai-exam-grading-showcase" not found.
  pause
  exit /b 1
)

echo.
echo === Starting Backend (Flask) on http://127.0.0.1:5000 ===
start "AI-Exam Backend" cmd /k "cd /d ai-exam-backend && python app.py"

echo.
echo === Starting Frontend (Vite) on http://localhost:3000 ===
start "AI-Exam Frontend" cmd /k "cd /d ai-exam-grading-showcase && npm run dev"

echo.
echo Both windows started. Close them to stop.