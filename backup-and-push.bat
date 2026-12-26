@echo off
echo Updating portfolio files...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-site.ps1"
echo.
echo Backing up and publishing to GitHub...
cd /d "%~dp0"
set "GIT=git"
where git >nul 2>nul || set "GIT=%LOCALAPPDATA%\Microsoft\WinGet\Packages\Git.MinGit_Microsoft.Winget.Source_8wekyb3d8bbwe\cmd\git.exe"
"%GIT%" add -A
"%GIT%" diff --cached --quiet || "%GIT%" commit -m "Update portfolio"
"%GIT%" push
echo.
echo Done! Your live GitHub Pages site will update in about 1 minute.
pause
