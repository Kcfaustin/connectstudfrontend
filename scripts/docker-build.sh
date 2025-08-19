#!/bin/bash

# Script de build Docker pour ConnectStud Frontend

set -e

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Variables
IMAGE_NAME="connectstud-frontend"
TAG=${1:-latest}
REGISTRY=${DOCKER_REGISTRY:-""}

echo -e "${GREEN}🚀 Building ConnectStud Frontend Docker image...${NC}"

# Build de l'image
docker build \
  --build-arg VITE_APP_NAME=ConnectStud \
  --build-arg VITE_APP_ENV=production \
  --build-arg VITE_API_URL=${VITE_API_URL:-"https://api.connectstud.com/api"} \
  --build-arg VITE_SUPABASE_URL=${VITE_SUPABASE_URL} \
  --build-arg VITE_SUPABASE_ANON_KEY=${VITE_SUPABASE_ANON_KEY} \
  -t ${IMAGE_NAME}:${TAG} \
  .

echo -e "${GREEN}✅ Image built successfully: ${IMAGE_NAME}:${TAG}${NC}"

# Tag pour le registry si spécifié
if [ ! -z "$REGISTRY" ]; then
  docker tag ${IMAGE_NAME}:${TAG} ${REGISTRY}/${IMAGE_NAME}:${TAG}
  echo -e "${GREEN}✅ Tagged for registry: ${REGISTRY}/${IMAGE_NAME}:${TAG}${NC}"
fi

# Afficher la taille de l'image
echo -e "${YELLOW}📊 Image size:${NC}"
docker images ${IMAGE_NAME}:${TAG} --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}"

echo -e "${GREEN}🎉 Build completed!${NC}"
echo -e "${YELLOW}💡 To run the container:${NC}"
echo -e "   docker run -p 3000:8080 ${IMAGE_NAME}:${TAG}"