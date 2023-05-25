#!/bin/bash

# Pull the latest changes from the GitHub repository
git pull origin master

# Install project dependencies
npm install

# Build the Next.js application
npm run build

# Restart the server
pm2 restart gemaverse_prod
