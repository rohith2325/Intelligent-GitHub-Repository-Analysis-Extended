Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host " Intelligent GitHub Repository Analysis" -ForegroundColor Green
Write-Host " AI-Powered GitHub Repository Intelligence Platform" -ForegroundColor Yellow
Write-Host "=====================================================================" -ForegroundColor Cyan

Write-Host "`nStarting FastAPI Backend Server on http://127.0.0.1:8002..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot/backend'; ./venv/Scripts/Activate.ps1; uvicorn app.main:app --host 127.0.0.1 --port 8002 --reload"

Start-Sleep -Seconds 2

Write-Host "Starting React + Vite Frontend..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot/frontend'; npm run dev"

Write-Host "`nIntelligent GitHub Repository Analysis startup initiated!" -ForegroundColor Green
Write-Host "Frontend: Check the Vite terminal for its URL." -ForegroundColor Cyan
Write-Host "Backend API Docs: http://127.0.0.1:8002/docs" -ForegroundColor Cyan