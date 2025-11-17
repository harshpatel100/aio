#!/bin/bash

# Build and deploy script
echo "Building and deploying Todo App..."

# Build images
docker-compose build

# Start services
docker-compose up -d

echo "Deployment completed!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000/api"