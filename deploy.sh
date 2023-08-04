#!/bin/bash

#enter in the folder
cd GemaverseV2

# Pull the latest changes from the GitHub repository
git stash
git pull origin main

# Install project dependencies
sudo npm install

# Build the Next.js application
sudo npm run build

# Restart the server
pm2 restart gemaverse_prod
