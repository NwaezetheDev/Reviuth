@REM Maven Wrapper script for Windows
@REM This is a simplified version - download the full wrapper on first build

@echo off

where mvn >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    mvn %*
) else (
    echo Error: Maven is not installed. Please install Maven or use the full Maven Wrapper.
    echo To install Maven Wrapper properly, run: mvn wrapper:wrapper
    exit /b 1
)
