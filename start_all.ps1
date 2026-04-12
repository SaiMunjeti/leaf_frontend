Write-Host "Starting Plant Disease Detection System..." -ForegroundColor Green

# Start Backend in new window (with port cleanup)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; Get-NetTCPConnection -LocalPort 8000, 8080 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id `$_.OwningProcess -Force }; if (-not (Test-Path venv)) { python -m venv venv }; .\venv\Scripts\Activate; pip install -r requirements.txt; python -m app.main" -WindowStyle Normal

# Start Frontend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm install; npm run dev" -WindowStyle Normal

Write-Host "Services are starting in separate windows." -ForegroundColor Cyan
Write-Host "Backend: http://localhost:8080"
Write-Host "Frontend: http://localhost:5173"
