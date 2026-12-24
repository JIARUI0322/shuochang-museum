@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (python local.py) else (py -3 local.py)
if errorlevel 1 start "" "index.html"
