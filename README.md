# 💰 CASH - Votre Compagnon Financier Intelligent

**CASH** est une application mobile moderne conçue avec **React Native** et **Expo**, offrant une solution complète et élégante pour la gestion de vos finances personnelles et communautaires. Que ce soit pour épargner, gérer des tontines ou effectuer des paiements rapides, CASH simplifie votre vie financière avec une interface intuitive et sécurisée.

---

## ✨ Fonctionnalités Principales

### 📱 Tableau de Bord & Gestion de Solde
- **Vue d'ensemble** : Visualisez votre solde en temps réel avec des graphiques élégants.
- **Suivi des flux** : Gestion intuitive des revenus et des dépenses.
- **Historique** : Accès rapide à toutes vos transactions passées.

### 👥 Tontines Modernisées
- **Épargne Collective** : Créez ou rejoignez des tontines en quelques clics.
- **Automatisation** : Gestion simplifiée des tours de rôle et des cotisations.
- **Transparence** : Suivi en temps réel de la progression du groupe.

### 🔒 Coffre-fort Personnel
- **Objectifs d'Épargne** : Épargnez pour vos projets spécifiques avec des coffres-forts dédiés.
- **Sécurité** : Verrouillage robuste pour protéger vos économies.

### ⚡ Paiements & QR Code
- **Paiement Instantané** : Scannez des QR codes pour payer en un clin d'œil.
- **Transferts P2P** : Envoyez de l'argent à vos proches instantanément.

### 🤖 Assistant IA Intégré
- **Conseiller Financier** : Un chatbot intelligent disponible 24/7 pour répondre à vos questions.
- **Analyse** : Conseils personnalisés basés sur vos habitudes de consommation.

### 🛡️ Sécurité Avancée
- **Authentification Forte** : Validation par OTP (Code à usage unique).
- **Protection Biométrique** : Support du FaceID / TouchID et code PIN.
- **Vérification KYC** : Processus de vérification d'identité intégré.

---

## 🚀 Installation et Configuration

Pour faire fonctionner le projet sur votre machine, suivez ces étapes :

### Prérequis
- **Node.js** (Version 18+ recommandée)
- **npm** ou **yarn**
- **Expo Go** (disponible sur [App Store](https://apps.apple.com/app/expo-go/id982107779) et [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)) ou un émulateur Android/iOS installé.

### 1. Cloner le projet
```bash
git clone <url-du-repo>
cd CASH2
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Lancer l'application
```bash
npx expo start
```

### 4. Ouvrir l'application
- **Mobile** : Scannez le QR Code affiché dans votre terminal avec l'application **Expo Go**.
- **Émulateur** : Appuyez sur `a` (Android) ou `i` (iOS) dans le terminal.
- **Web** : Appuyez sur `w` pour ouvrir dans votre navigateur.

---

## 🛠️ Stack Technique

- **Framework** : [React Native](https://reactnative.dev/)
- **Runtime Environment** : [Expo](https://expo.dev/)
- **Navigation** : [Expo Router](https://docs.expo.dev/router/introduction/) (Navigation basée sur le système de fichiers)
- **Animations** : [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Icônes** : [Lucide React Native](https://lucide.dev/)
- **Typage** : [TypeScript](https://www.typescriptlang.org/)

---

## 📂 Structure du Projet

```text
CASH2/
├── app/                  # Routes et pages (Expo Router)
│   ├── (tabs)/           # Navigation principale (Accueil, Safe, Tontine, etc.)
│   ├── ai-chat.tsx       # Interface de l'assistant IA
│   ├── login.tsx         # Page de connexion
│   ├── inscription.tsx   # Page d'inscription
│   └── _layout.tsx       # Configuration globale du layout
├── assets/               # Images, polices et ressources statiques
├── components/           # Composants UI réutilisables
├── data/                 # Mock data et configurations
└── package.json          # Dépendances et scripts
```

---

## 🤝 Contribution

1. Create a Branch (`git checkout -b feature/AmazingFeature`)
2. Commit your Changes (`git commit -m 'Add AmazingFeature'`)
3. Push to the Branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

---

## 📝 Licence

Distribué sous licence privée. Voir `LICENSE` pour plus d'informations.

---
*Développé avec ❤️ pour transformer votre expérience financière.*
