@echo off
echo ==========================================
echo      Starting Dijkstra Visualizer
echo ==========================================

echo [1/2] Checking Backend Environment...
if not exist "venv\Scripts\python.exe" (
    echo Virtual environment not found. Creating...
    python -m venv venv
    echo Installing dependencies...
    venv\Scripts\pip install -r backend\requirements.txt
)

echo [2/2] Checking Frontend Environment...
if not exist "frontend\node_modules" (
    echo Node modules not found. Installing...
    cd frontend
    call npm install
    cd ..
)

echo.
echo Starting Servers...
echo.

REM Start Backend
start "Dijkstra Backend" cmd /k "title Backend && venv\Scripts\uvicorn backend.main:app --reload --port 8000"

REM Start Frontend
cd frontend
start "Dijkstra Frontend" cmd /k "title Frontend && npm run dev"

echo Done! application should open shortly.
