# ConnectStud - Plateforme Freelance Étudiante

## 🚀 Description
ConnectStud est une plateforme qui connecte les étudiants talentueux avec des clients ayant besoin de leurs compétences.

## 📋 Prérequis
- Node.js 18+
- npm ou yarn

## 🛠️ Installation

```bash
# Cloner le repository
git clone <repository-url>
cd connectstud-frontend

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Démarrer le serveur de développement
npm run dev
```

## 🏗️ Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Build pour la production
- `npm run preview` - Prévisualise le build de production
- `npm run lint` - Vérifie le code avec ESLint
- `npm run lint:fix` - Corrige automatiquement les erreurs ESLint

## 🔧 Configuration

### Variables d'environnement
Copiez `.env.example` vers `.env` et configurez les variables nécessaires.

### Déploiement
Le projet utilise GitHub Actions pour le CI/CD automatique vers Netlify.

## 🧪 Tests
```bash
npm run test
```

## 📦 Build
```bash
npm run build
```

## 🚀 Déploiement
Le déploiement se fait automatiquement via GitHub Actions lors des push sur la branche `main`.

## 🤝 Contribution
1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence
Ce projet est sous licence MIT.