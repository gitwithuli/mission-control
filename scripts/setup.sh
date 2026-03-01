#!/bin/bash
set -e

echo "=== Mission Control Setup ==="

cd "$(dirname "$0")/.."

# Install dependencies
echo "Installing dependencies..."
npm install

# Create data directory for SQLite
mkdir -p data

# Copy env template if no .env.local exists
if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "Created .env.local from template — edit it with your tokens."
fi

# Build for production
echo "Building..."
npm run build

echo ""
echo "=== Setup Complete ==="
echo "Edit .env.local with your tokens, then run:"
echo "  npm start                          (foreground)"
echo "  pm2 start ecosystem.config.js      (background)"
