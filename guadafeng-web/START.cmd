@echo off
cd /d "%~dp0"
echo Keep this window open while playing. Close it to stop.
if exist "%LocalAppData%\Programs\Python\Python313\python.exe" (
 "%LocalAppData%\Programs\Python\Python313\python.exe" local.py
) else (
 python local.py
)
pause
