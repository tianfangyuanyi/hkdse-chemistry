@echo off
rem emulate the user's PATH: stale nodejs dir first, Goose npx shim, NO workbuddy node
set "PATH=C:/Program Files (x86)\nodejs;C:/Users/frank/AppData/Local/Goose/bin;C:/Program Files\Git\cmd;C:/Windows/system32;C:/Windows;C:/Windows/System32/Wbem"
call "%~dp0publish.cmd"
