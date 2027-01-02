@echo off
rem ============================================================
rem  Rebuild the three Obsidian mind-map files from the vault:
rem    00 Mind Map.canvas / HKDSE Chemistry Mind Map.xmind / 00 Mind Map.html
rem  Run this AFTER you add/rename/delete sections in your notes.
rem  Then run publish.cmd if you also want the website mind map refreshed.
rem  Uses the bundled Node.js in runtime\ - no other dependency.
rem ============================================================
cd /d "%~dp0"
set "NODE=%~dp0runtime\node\node.exe"
if not exist "%NODE%" ( echo ERROR: runtime\node\node.exe not found & pause & exit /b 1 )
"%NODE%" rebuild-mindmaps.mjs
if errorlevel 1 ( echo FAILED - read the error above & pause & exit /b 1 )
echo.
echo Vault mind maps updated. Open Obsidian to see them.
echo To refresh the website mind map too, run publish.cmd.
pause
