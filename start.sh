#!/bin/bash
echo "Starting production server..."

# Set production environment
export NODE_ENV=production

# Start the server
node server/index.js
