@echo off
title Intelligent GitHub Repository Analysis Launcher

echo =====================================================================
echo  Intelligent GitHub Repository Analysis
echo  AI-Powered GitHub Repository Intelligence Platform
echo =====================================================================
echo.

echo Starting FastAPI Backend Server on http://127.0.0.1:8002...
start "Intelligent GitHub Repository Analysis Backend" cmd /k "cd /d %~dp0backend && venv\Scripts\activate && uvicorn app.main:app --host 127.0.0.1 --port 8002 --reload"

timeout /t 2 /nobreak >nul

echo Starting React + Vite Frontend...
start "Intelligent GitHub Repository Analysis Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo =====================================================================
echo  Intelligent GitHub Repository Analysis startup initiated!
echo  Frontend: Check the Vite terminal for its URL.
echo  Backend Docs: http://127.0.0.1:8002/docs
echo =====================================================================
pause