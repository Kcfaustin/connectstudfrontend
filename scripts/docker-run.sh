#!/bin/bash

# Script pour lancer le container ConnectStud Frontend

set -e

# Couleurs pour les logs
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Variables
IMAGE_NAME="connectstud-frontend"
TAG=${1:-latest}
CONTAINER_NAME="connectstud-frontend-container"
PORT=${2:-3000}

echo -e "${GREEN}🚀 Starting ConnectStud Frontend container...${NC}"

# Arrêter le container existant s'il existe
if [ $(docker ps -aq -f name=${CONTAINER_NAME}) ]; then
    echo -e "${YELLOW}🛑 Stopping existing container...${NC}"
    docker stop ${CONTAINER_NAME}
    docker rm ${CONTAINER_NAME}
fi

# Lancer le nouveau container
docker run -d \
  --name ${CONTAINER_NAME} \
  -p ${PORT}:8080 \
  --restart unless-stopped \
  ${IMAGE_NAME}:${TAG}

echo -e "${GREEN}✅ Container started successfully!${NC}"
echo -e "${YELLOW}🌐 Application available at: http://localhost:${PORT}${NC}"
echo -e "${YELLOW}📊 Container logs: docker logs -f ${CONTAINER_NAME}${NC}"
echo -e "${YELLOW}🛑 Stop container: docker stop ${CONTAINER_NAME}${NC}"
