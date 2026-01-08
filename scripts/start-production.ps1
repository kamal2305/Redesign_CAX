# Production Startup Script for Windows PowerShell
Write-Host "Starting CreateX Architects Production Server..." -ForegroundColor Green

# Set environment variable
$env:NODE_ENV = "production"

# Check if build exists
if (-not (Test-Path "dist")) {
    Write-Host "Building application first..." -ForegroundColor Yellow
    npm run build
}

# Start the server
Write-Host "Starting server on port 5000..." -ForegroundColor Cyan
Write-Host "Open http://localhost:5000 in your browser" -ForegroundColor Cyan
npm run start

