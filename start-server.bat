@echo off
echo ========================================
echo Medical Charges Dashboard - Local Server
echo ========================================
echo.
echo Starting local web server on port 8000...
echo.
echo Once the server starts, open your browser to:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

python -m http.server 8000
