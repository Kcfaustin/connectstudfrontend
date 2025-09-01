# Dockerfile pour ConnectStud Frontend
# Multi-stage build pour optimiser la taille de l'image finale

# Stage 1: Build stage
FROM node:18-alpine AS builder

# Define build-time arguments
ARG VITE_BASE_URL
ARG NODE_ENV

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer TOUTES les dépendances (production + dev) pour le build
RUN npm ci --silent --production=false

# Copier le code source
COPY . .

# Build de l'application
RUN VITE_BASE_URL=$VITE_BASE_URL NODE_ENV=$NODE_ENV npm run build

# Stage 2: Production stage
FROM nginx:alpine AS production

# Installer des outils utiles pour le debugging
RUN apk add --no-cache curl

# Copier la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/nginx.conf

# Copier les fichiers buildés depuis le stage précédent
COPY --from=builder /app/dist /usr/share/nginx/html

# Créer un utilisateur non-root pour la sécurité
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Changer les permissions
RUN chown -R nextjs:nodejs /usr/share/nginx/html && \
    chown -R nextjs:nodejs /var/cache/nginx && \
    chown -R nextjs:nodejs /var/log/nginx && \
    chown -R nextjs:nodejs /etc/nginx/conf.d

# Créer les répertoires nécessaires avec les bonnes permissions
RUN touch /var/run/nginx.pid && \
    chown -R nextjs:nodejs /var/run/nginx.pid

# Exposer le port 8080 (non-root)
EXPOSE 8080

# Utiliser l'utilisateur non-root
USER nextjs

# Healthcheck pour vérifier que l'application fonctionne
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/ || exit 1

# Commande par défaut
CMD ["nginx", "-g", "daemon off;"]
