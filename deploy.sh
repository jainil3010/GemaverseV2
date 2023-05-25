#!/bin/bash

#enter in the folder
cd GemaverseV2

# Pull the latest changes from the GitHub repository
git pull origin main

# Install project dependencies
npm install

# Build the Next.js application
npm run build

# Restart the server
pm2 restart gemaverse_prod
