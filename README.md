# 📦 Démos Fetch API - Pack Complet

**Formation DWWM - 2025**

---

## 📚 Description

Ce dossier contient **10 démos progressives** pour apprendre l'API Fetch en JavaScript. Chaque démo est organisée en **fichiers séparés** (PHP, CSS, JS) pour une meilleure structure pédagogique.

Les démos sont conçues pour être pédagogiques avec :
- ✅ Des **fichiers séparés** (index.php, style.css, script.js)
- ✅ Des **annotations techniques simples** pour comprendre chaque étape
- ✅ Des **exemples concrets** et interactifs
- ✅ Des **exercices suggérés** à la fin de chaque démo

---

## 🗂️ Structure des démos

```
demo-fetch/
├── get/                          # Démo 1 : GET simple
│   ├── index.php                 # Structure HTML
│   ├── style.css                 # Styles CSS
│   └── script.js                 # JavaScript avec commentaires
├── get-params/                   # Démo 2 : GET avec paramètres
│   ├── index.php
│   ├── style.css
│   └── script.js
├── post-create/                  # Démo 3 : POST pour créer
│   ├── index.php
│   ├── style.css
│   └── script.js
├── headers-auth/                 # Démo 4 : Headers & Auth
│   ├── index.php
│   ├── style.css
│   └── script.js
├── error-handling/               # Démo 5 : Gestion d'erreurs
│   ├── index.php
│   ├── style.css
│   └── script.js
├── promise-all/                  # Démo 6 : Promise.all()
│   ├── index.php
│   ├── style.css
│   └── script.js
├── pagination/                   # Démo 7 : Pagination
│   ├── index.php
│   ├── style.css
│   └── script.js
├── file-upload/                  # Démo 8 : Upload de fichiers
│   ├── index.php
│   ├── style.css
│   └── script.js
├── weather-api/                  # Démo 9 : API Météo + Géoloc
│   ├── index.php
│   ├── style.css
│   └── script.js
└── dashboard-complete/           # Démo 10 : Dashboard complet
    ├── index.php
    ├── style.css
    └── script.js
```

---

## 🎯 Démos disponibles

### 🟢 **Débutant** (Démos 1-3)

#### **1. GET Simple** (`get/`)
- 🎓 **Objectif** : Comprendre le flux basique de Fetch
- 🌐 **API** : JSONPlaceholder (utilisateurs)
- ⏱️ **Durée** : 20 minutes
- 📝 **Concepts** :
  - Requête GET de base
  - `.json()` pour parser
  - `response.ok` pour vérifier le statut
  - `try/catch` pour gérer les erreurs

#### **2. GET avec paramètres** (`get-params/`)
- 🎓 **Objectif** : Utiliser des paramètres d'URL
- 🌐 **API** : REST Countries (pays)
- ⏱️ **Durée** : 30 minutes
- 📝 **Concepts** :
  - Paramètres dans l'URL
  - Template literals pour construire l'URL
  - Recherche dynamique
  - Filtres par région

#### **3. POST - Créer des données** (`post-create/`)
- 🎓 **Objectif** : Envoyer des données au serveur
- 🌐 **API** : JSONPlaceholder (posts)
- ⏱️ **Durée** : 30 minutes
- 📝 **Concepts** :
  - Méthode POST
  - Headers (Content-Type)
  - `JSON.stringify()` pour le body
  - Formulaire et validation

---

### 🟡 **Intermédiaire** (Démos 4-7)

#### **4. Headers & Authentification** (`headers-auth/`)
- 🎓 **Objectif** : Maîtriser les en-têtes HTTP
- 🌐 **API** : GitHub API
- ⏱️ **Durée** : 40 minutes
- 📝 **Concepts** :
  - Headers personnalisés
  - Accept, Authorization, User-Agent
  - Lire les headers de réponse
  - Rate limiting

#### **5. Gestion d'erreurs** (`error-handling/`)
- 🎓 **Objectif** : Gérer tous les types d'erreurs
- 🌐 **API** : HTTPBin (tests HTTP)
- ⏱️ **Durée** : 45 minutes
- 📝 **Concepts** :
  - Codes HTTP (404, 500, 401, 403...)
  - Timeout avec AbortSignal
  - Network errors
  - JSON parse errors
  - Tests interactifs

#### **6. Promise.all()** (`promise-all/`)
- 🎓 **Objectif** : Charger plusieurs ressources en parallèle
- 🌐 **API** : JSONPlaceholder (users, posts, comments, albums)
- ⏱️ **Durée** : 35 minutes
- 📝 **Concepts** :
  - Chargement parallèle vs séquentiel
  - `Promise.all()` pour optimiser
  - Comparaison des performances
  - Affichage temps réel

#### **7. Pagination** (`pagination/`)
- 🎓 **Objectif** : Gérer la pagination d'une API
- 🌐 **API** : JSONPlaceholder (photos)
- ⏱️ **Durée** : 40 minutes
- 📝 **Concepts** :
  - Pagination classique (`_page`, `_limit`)
  - Scroll infini
  - Détection de scroll
  - 2 modes interchangeables

---

### 🔴 **Avancé** (Démos 8-10)

#### **8. Upload de fichiers** (`file-upload/`)
- 🎓 **Objectif** : Upload de fichiers avec preview
- 🌐 **API** : HTTPBin (test upload)
- ⏱️ **Durée** : 45 minutes
- 📝 **Concepts** :
  - FormData
  - Drag & Drop
  - Preview d'images
  - Multi-fichiers
  - Barre de progression

#### **9. API Météo + Géolocalisation** (`weather-api/`)
- 🎓 **Objectif** : Chaîner plusieurs API
- 🌐 **API** : Open-Meteo + Geocoding
- ⏱️ **Durée** : 50 minutes
- 📝 **Concepts** :
  - Géolocalisation du navigateur
  - Chaînage d'API (geocoding + météo)
  - Prévisions 7 jours
  - Recherche de villes

#### **10. Dashboard complet ⭐** (`dashboard-complete/`)
- 🎓 **Objectif** : Application complète avec cache
- 🌐 **API** : Multiples (Dog API, Quotable, Bored API, GitHub...)
- ⏱️ **Durée** : 60 minutes
- 📝 **Concepts** :
  - 6 widgets différents
  - Cache avec TTL (Time To Live)
  - Auto-refresh configurable
  - `Promise.allSettled()`
  - Gestion d'erreurs par widget
  - Indicateurs cache/fresh

---

## 🚀 Comment utiliser ces démos

### **Option 1 : Serveur PHP local**
```bash
# Avec PHP installé (recommandé pour les fichiers .php)
cd demo-fetch/get
php -S localhost:8000

# Puis ouvre : http://localhost:8000/
```

### **Option 2 : Serveur Python**
```bash
# Avec Python installé
cd demo-fetch/get
python -m http.server 8000

# Puis ouvre : http://localhost:8000/
```

### **Option 3 : XAMPP/WAMP/MAMP**
1. Place le dossier `demo-fetch/` dans le répertoire `htdocs/` (XAMPP) ou `www/` (WAMP)
2. Démarre Apache
3. Ouvre : `http://localhost/demo-fetch/get/`

### **Option 4 : VS Code Live Server**
1. Installe l'extension "Live Server" dans VS Code
2. Clique droit sur `index.php`
3. Sélectionne "Open with Live Server"

---

## 📖 Progression recommandée

### **Semaine 1 : Bases de Fetch (Démos 1-3)**
- **Jour 1** : Démo 1 - GET Simple
- **Jour 2** : Démo 2 - GET avec paramètres
- **Jour 3** : Démo 3 - POST
- **Jour 4** : Révision + Exercices
- **Jour 5** : Projet libre avec les 3 premières démos

### **Semaine 2 : Fetch Intermédiaire (Démos 4-7)**
- **Jour 1** : Démo 4 - Headers & Auth
- **Jour 2** : Démo 5 - Gestion d'erreurs
- **Jour 3** : Démo 6 - Promise.all()
- **Jour 4** : Démo 7 - Pagination
- **Jour 5** : Projet intégrant plusieurs concepts

### **Semaine 3 : Fetch Avancé (Démos 8-10)**
- **Jour 1-2** : Démo 8 - File Upload
- **Jour 3** : Démo 9 - Weather API
- **Jour 4-5** : Démo 10 - Dashboard complet

---

## 💡 Conseils d'apprentissage

### **Avant de commencer une démo :**
1. ✅ Lis le fichier `script.js` pour voir le flux général
2. ✅ Regarde le `style.css` pour comprendre la structure visuelle
3. ✅ Ouvre la Console Chrome (F12) pour voir les logs

### **Pendant la démo :**
1. ✅ Teste les fonctionnalités
2. ✅ Regarde l'onglet "Network" dans les DevTools
3. ✅ Modifie le code JavaScript et observe les changements
4. ✅ Provoque des erreurs volontairement pour voir comment elles sont gérées

### **Après la démo :**
1. ✅ Fais les exercices suggérés (dans les commentaires du script.js)
2. ✅ Essaye de recréer la démo sans regarder le code
3. ✅ Combine plusieurs concepts des démos précédentes

---

## 🎓 Compétences acquises

Après avoir complété les 10 démos, tu sauras :

### **Fetch basique**
- ✅ Faire des requêtes GET, POST, PUT, DELETE
- ✅ Utiliser async/await et .then()
- ✅ Parser du JSON avec .json()
- ✅ Vérifier le statut avec response.ok

### **Fetch intermédiaire**
- ✅ Passer des headers personnalisés
- ✅ Gérer complètement les erreurs
- ✅ Utiliser Promise.all() pour l'optimisation
- ✅ Implémenter la pagination
- ✅ Gérer les timeouts

### **Fetch avancé**
- ✅ Upload de fichiers avec FormData
- ✅ Chaîner plusieurs API
- ✅ Implémenter un système de cache
- ✅ Créer un dashboard complet
- ✅ Gérer la géolocalisation

---

## 🔧 APIs utilisées

Toutes les APIs sont **gratuites** et **sans clé API** (sauf GitHub qui a une limite plus élevée avec token) :

- 🌐 **JSONPlaceholder** - https://jsonplaceholder.typicode.com/
- 🌍 **REST Countries** - https://restcountries.com/
- 🐙 **GitHub API** - https://api.github.com/
- 🧪 **HTTPBin** - https://httpbin.org/
- ☀️ **Open-Meteo** - https://open-meteo.com/
- 🐕 **Dog API** - https://dog.ceo/
- 💬 **Quotable** - https://api.quotable.io/
- 🎲 **Bored API** - https://www.boredapi.com/

---

## 📁 Structure des fichiers

Chaque démo contient 3 fichiers :

### **index.php**
- Structure HTML de la page
- Liens vers style.css et script.js
- Contenu du body (formulaires, boutons, etc.)

### **style.css**
- Tous les styles CSS
- Organisation par composants
- Commentaires d'en-tête

### **script.js**
- Tout le JavaScript
- Commentaires en tutoiement
- Points clés à retenir
- Exercices suggérés

---

## 🐛 Problèmes fréquents

### **Les fichiers CSS/JS ne se chargent pas**
Si tu ouvres le fichier en double-cliquant (file://), les chemins relatifs peuvent ne pas fonctionner. **Solution** : utilise un serveur local (voir "Comment utiliser").

### **CORS Error**
Si tu vois une erreur CORS, c'est normal avec certaines APIs. **Solutions** :
- Utilise un serveur local (PHP, Python, etc.)
- Utilise l'extension "Allow CORS" dans Chrome (uniquement pour dev)

### **API non disponible**
Si une API ne répond pas :
- Vérifie ta connexion internet
- Attends quelques minutes (certaines APIs ont des limites)
- Essaye avec une autre API similaire

### **Les données ne s'affichent pas**
- Ouvre la Console (F12) pour voir les erreurs
- Vérifie l'onglet "Network" pour voir si la requête est partie
- Regarde le code HTTP retourné (200 = OK, 404 = Not Found, etc.)

---

## 📝 Exercices finaux

Après avoir terminé toutes les démos, essaye de créer :

1. **Application Météo complète**
   - Géolocalisation automatique
   - Recherche de villes
   - Prévisions 7 jours
   - Sauvegarde des villes favorites dans localStorage

2. **Gestionnaire de tâches avec API**
   - CRUD complet (Create, Read, Update, Delete)
   - Authentification simulée
   - Upload de fichiers joints aux tâches
   - Pagination et filtres

3. **Dashboard multi-API**
   - 5-6 widgets différents
   - Cache intelligent
   - Auto-refresh
   - Gestion d'erreurs robuste
   - Statistiques en temps réel

---

## 🎉 Bon apprentissage !

N'hésite pas à modifier le code, à casser des choses, et à expérimenter. C'est comme ça qu'on apprend le mieux !

**Tu as des questions ?** Utilise :
- La console JavaScript (console.log)
- Les DevTools Chrome (F12)
- La documentation MDN sur Fetch

---

**Créé avec ❤️ pour la formation DWWM - 2025**
