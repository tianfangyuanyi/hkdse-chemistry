@echo off
rem ============================================================
rem  Publish HKDSE Chemistry notes to GitHub Pages
rem  - copies your notes from the vault into the site content
rem  - regenerates the web mind map
rem  - builds the site, commits and pushes to GitHub
rem  - GitHub Actions then rebuilds the website (1-2 minutes)
rem ============================================================
setlocal
set "VAULT=C:\Users\frank\Documents\HKDSE-Chemistry-Quick-Revision"
set "SITE=C:\Users\frank\Documents\HKDSE-Chemistry-Site"

echo [1/5] Copying notes from vault to site content ...
if not exist "%VAULT%\Topics" ( echo ERROR: vault folder not found: %VAULT% & pause & exit /b 1 )
robocopy "%VAULT%\Topics"      "%SITE%\content\Topics"      /MIR /NFL /NDL /NJH /NJS >nul
robocopy "%VAULT%\Toolkit"     "%SITE%\content\Toolkit"     /MIR /NFL /NDL /NJH /NJS >nul
robocopy "%VAULT%\By Type"     "%SITE%\content\By Type"     /MIR /NFL /NDL /NJH /NJS >nul
robocopy "%VAULT%\Attachments" "%SITE%\content\Attachments" /MIR /NFL /NDL /NJH /NJS >nul
copy /Y "%VAULT%\*.md" "%SITE%\content\" >nul
copy /Y "%VAULT%\00 Index.md" "%SITE%\content\index.md" >nul

echo [2/5] Regenerating the web mind map ...
pushd "%SITE%"
node transform-mindmap.mjs
if errorlevel 1 ( echo MIND MAP STEP FAILED (node not found?) & popd & pause & exit /b 1 )

echo [3/5] Building the site ...
call npx quartz build
if errorlevel 1 (
  echo BUILD FAILED - nothing was pushed. Read the error above, fix it, then run this script again.
  popd & pause & exit /b 1
)

echo [4/5] Committing and pushing to GitHub ...
git add -A
git commit -m "Update notes %DATE% %TIME%" >nul 2>&1 || echo Nothing new to commit - pushing anyway.
git pull --rebase origin main
if errorlevel 1 ( echo REBASE CONFLICT - a commit could not be replayed. Resolve it manually in this folder, then run: git push origin main
  popd & pause & exit /b 1 )
git push origin main
if errorlevel 1 (
  echo PUSH FAILED - check internet / GitHub login ^(a browser window may pop up for sign-in^), then run this script again.
  popd & pause & exit /b 1
)

echo [5/5] SUCCESS - GitHub Actions is rebuilding the website now (1-2 minutes).
echo Site:  https://tianfangyuanyi.github.io/hkdse-chemistry/
popd
pause
