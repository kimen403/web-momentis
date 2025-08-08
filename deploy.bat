@echo off
REM Deployment script for Vercel (Windows)
REM Usage: deploy.bat [staging|production]

set ENVIRONMENT=%1
if "%ENVIRONMENT%"=="" set ENVIRONMENT=staging

echo 🚀 Starting deployment to %ENVIRONMENT%...

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 goto :error

REM Run linting
echo 🔍 Running linter...
call npm run lint
if %errorlevel% neq 0 goto :error

REM Test build
echo 🔨 Testing build...
call npm run build
if %errorlevel% neq 0 goto :error

echo ✅ Build successful!

REM Deploy based on environment
if "%ENVIRONMENT%"=="production" (
    echo 🌟 Deploying to production...
    call vercel --prod
) else (
    echo 🚧 Deploying to staging...
    call vercel
)

echo 🎉 Deployment complete!
echo 📋 Next steps:
echo    1. Check deployment URL in Vercel dashboard
echo    2. Test contact form functionality
echo    3. Verify all sections load correctly
echo    4. Test responsive design
goto :end

:error
echo ❌ Build failed! Please fix errors before deploying.
exit /b 1

:end
