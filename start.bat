@echo off
title RepoMind AI - Extended Launcher

echo =====================================================================
echo  RepoMind AI - Extended
echo  AI-Powered GitHub Repository Intelligence Platform
echo =====================================================================
echo.

echo Starting FastAPI Backend Server on http://127.0.0.1:8002...
start "RepoMind AI Backend" cmd /k "cd /d %~dp0backend && venv\Scripts\activate && uvicorn app.main:app --host 127.0.0.1 --port 8002 --reload"

timeout /t 2 /nobreak >nul

echo Starting React + Vite Frontend...
start "RepoMind AI Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo =====================================================================
echo  RepoMind AI - Extended startup initiated!
echo  Frontend: Check the Vite terminal for its URL.
echo  Backend Docs: http://127.0.0.1:8002/docs
echo =====================================================================
pause