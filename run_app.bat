@echo off
start /b cmd /c "cd backend && npm run dev"
start /b cmd /c "cd frontend && npm run dev"
echo Application starting in background...
