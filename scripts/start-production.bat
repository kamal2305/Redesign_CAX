@echo off
echo Starting CreateX Architects Production Server...

REM Set environment variable
set NODE_ENV=production

REM Check if build exists
if not exist "dist" (
    echo Building application first...
    call npm run build
)

REM Start the server
echo Starting server on port 5000...
echo Open http://localhost:5000 in your browser
call npm run start

pause

