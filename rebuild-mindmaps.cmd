@echo off
rem ============================================================
rem  Rebuild the three Obsidian mind-map files from the vault:
rem    00 Mind Map.canvas / HKDSE Chemistry Mind Map.xmind / 00 Mind Map.html
rem  Run this AFTER you add/rename/delete sections in your notes.
rem  Then run publish.cmd if you also want the website mind map refreshed.
rem ============================================================
cd /d "%~dp0"
python -X utf8 rebuild_mindmaps.py
if errorlevel 1 ( echo FAILED - read the error above & pause & exit /b 1 )
echo.
echo Vault mind maps updated. Open Obsidian to see them.
echo To refresh the website mind map too, run publish.cmd.
pause
