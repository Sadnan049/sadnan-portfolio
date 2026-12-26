@echo off
echo Updating portfolio files...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-site.ps1"
echo.
echo Backing up and publishing to GitHub...
cd /d "%~dp0"
git add -A
git diff --cached --quiet && (
  echo No new changes to upload.
  pause
  exit /b 0
)
git commit -m "Update portfolio"
git push
echo.
echo Done! Your live GitHub Pages site will update in about 1 minute.
pause
