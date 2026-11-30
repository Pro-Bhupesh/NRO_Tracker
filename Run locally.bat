@echo off
REM Opens NRO Tracker through a small local web server (needed for the installable app and offline copy).
REM Double-clicking index.html also works; use this if your browser shows a blank page.
cd /d "%~dp0"
start "" http://localhost:8000/index.html
python -m http.server 8000
