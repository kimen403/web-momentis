#!/bin/bash

# Deployment script for Vercel
# Usage: ./deploy.sh [staging|production]

ENVIRONMENT=${1:-staging}

echo "🚀 Starting deployment to $ENVIRONMENT..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run linting
echo "🔍 Running linter..."
npm run lint

# Test build
echo "🔨 Testing build..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Deploy based on environment
    if [ "$ENVIRONMENT" = "production" ]; then
        echo "🌟 Deploying to production..."
        vercel --prod
    else
        echo "🚧 Deploying to staging..."
        vercel
    fi
    
    echo "🎉 Deployment complete!"
    echo "📋 Next steps:"
    echo "   1. Check deployment URL in Vercel dashboard"
    echo "   2. Test contact form functionality"
    echo "   3. Verify all sections load correctly"
    echo "   4. Test responsive design"
else
    echo "❌ Build failed! Please fix errors before deploying."
    exit 1
fi
