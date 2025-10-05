#!/usr/bin/env bash
# === One-click launcher for Backend (Flask) and Frontend (React/Vite) ===
# Expected structure (this script should sit next to both folders):
#   ai-exam-backend/
#   ai-exam-grading-showcase/

set -e
cd "$(dirname "$0")"

if [ ! -d "ai-exam-backend" ]; then
  echo "[ERROR] Folder 'ai-exam-backend' not found."
  exit 1
fi
if [ ! -d "ai-exam-grading-showcase" ]; then
  echo "[ERROR] Folder 'ai-exam-grading-showcase' not found."
  exit 1
fi

echo
echo "=== Starting Backend (Flask) on http://127.0.0.1:5000 ==="
( cd ai-exam-backend && python app.py ) &
BACKEND_PID=$!

echo
echo "=== Starting Frontend (Vite) on http://localhost:3000 ==="
( cd ai-exam-grading-showcase && npm run dev ) &
FRONTEND_PID=$!

echo
echo "Backend PID:  $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Press Ctrl+C to stop both."
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true; exit 0" INT
wait