#!/bin/bash
echo "Starting production build..."

# Install dependencies
npm ci

# Build Eleventy site
npm run build

echo "Build complete. Output in _site/"
