#!/bin/bash

# GitHub Setup Script for Advisor in a Box
echo "🐙 Setting up GitHub for Advisor in a Box..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the right directory?"
    exit 1
fi

# Check if .env.local exists and warn
if [ -f ".env.local" ]; then
    echo "⚠️  Warning: .env.local found. Make sure it's in .gitignore!"
    echo "   This file contains sensitive information and should NOT be committed."
fi

# Check if .gitignore exists
if [ ! -f ".gitignore" ]; then
    echo "❌ Error: .gitignore not found. Creating one..."
    # Create basic .gitignore
    cat > .gitignore << EOF
# Dependencies
node_modules/
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
.next/
out/
build/
dist/
.vercel
.supabase/
EOF
    echo "✅ Created .gitignore file"
fi

# Initialize git repository if not already done
if [ ! -d ".git" ]; then
    echo "🔧 Initializing git repository..."
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Check git status
echo "📋 Current git status:"
git status

echo ""
echo "🎯 Next steps:"
echo "1. Create GitHub account at github.com"
echo "2. Create new repository on GitHub"
echo "3. Add remote origin:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/advisor-in-a-box.git"
echo "4. Add and commit files:"
echo "   git add ."
echo "   git commit -m 'Initial commit: Advisor in a Box MVP'"
echo "5. Push to GitHub:"
echo "   git push -u origin main"
echo ""
echo "📖 Follow GITHUB_SETUP_GUIDE.md for detailed instructions"
echo "🚀 Happy coding! 🏆"
