# Portfolio Personnel - Site Web

## 📋 Description du Projet

Ce projet est un site web personnel créé dans le cadre du cours de **Programmation Web I**. Il présente mon parcours académique, mes compétences, mes expériences professionnelles et mes passions à travers une interface moderne et responsive.

## 🎯 Objectifs

- Créer un site web personnel professionnel et attractif
- Mettre en pratique les connaissances acquises en HTML5, CSS3 et JavaScript
- Utiliser les balises sémantiques HTML5
- Créer un design responsive et moderne
- Implémenter des fonctionnalités interactives avec JavaScript

## 📁 Structure du Projet

```
Portfolio-Projet/
│
├── index.html              # Page d'accueil
├── parcours.html           # Parcours académique
├── competences.html        # Compétences informatiques
├── experiences.html        # Stages et expériences
├── manifestations.html     # Événements et formations
├── matieres.html          # Matières et projets
├── passions.html          # Passions et loisirs
├── quiz.html              # Quiz interactif
├── contact.html           # Formulaire de contact
├── temoignage.html        # Témoignage sur l'IIT
│
├── css/
│   ├── style.css          # Styles principaux
│   └── pages.css          # Styles des pages internes
│
├── js/
│   ├── main.js            # JavaScript principal
│   └── quiz.js            # Logique du quiz
│
├── images/                # Images du site
│   ├── profile.jpg
│   ├── diplome-licence.jpg
│   ├── diplome-bac.jpg
│   └── event*.jpg
│
└── README.md              # Documentation du projet
```

## 🌟 Fonctionnalités

### 1. Page d'Accueil (index.html)
- Hero section avec présentation personnelle
- Biographie succincte
- Liens vers les réseaux sociaux
- Navigation vers toutes les sections du site
- Statistiques et aperçu des compétences

### 2. Parcours Académique (parcours.html)
- Timeline interactive du parcours éducatif
- Affichage des diplômes avec images
- Certifications et formations continues
- Résumé des compétences acquises

### 3. Compétences (competences.html)
- Catégorisation des compétences techniques
- Barres de progression pour chaque compétence
- Organisation par domaines (Web, Programmation, BDD, etc.)
- Niveaux de maîtrise clairement indiqués

### 4. Expériences (experiences.html)
- Liste détaillée des stages réalisés
- Descriptions des missions et objectifs
- Projets freelance et bénévolat
- Durée et lieu de chaque expérience

### 5. Manifestations (manifestations.html)
- Galerie photo des événements
- Descriptions des conférences et formations
- Hackathons et compétitions
- Événements marquants avec détails

### 6. Matières & Projets (matieres.html)
- Liste des matières étudiées
- Projets académiques réalisés
- Technologies utilisées dans chaque projet
- Descriptions détaillées des TP

### 7. Passions (passions.html)
- Présentation des passions : Calisthenics, Fashion, Video Editing, Photography, Networking
- Qualités personnelles et professionnelles
- Philosophie et valeurs
- Galerie photo "Fitness & Devura"

### 8. Quiz Interactif (quiz.html)
- **12 questions** sur le développement web
- Calcul automatique du score
- Affichage des réponses correctes
- Messages personnalisés selon le résultat
- Interface interactive et moderne

### 9. Contact (contact.html)
- Formulaire HTML complet
- Validation des champs
- Informations de contact multiples
- Message de confirmation d'envoi

### 10. Témoignage IIT (temoignage.html)
- Témoignage détaillé sur l'institut
- Points forts de la formation
- Recommandations personnelles
- Évaluation 5 étoiles

## 🎨 Technologies Utilisées

### HTML5
- Balises sémantiques (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Formulaires avec validation
- Attributs d'accessibilité (ARIA)
- Meta tags pour le SEO

### CSS3
- Variables CSS (Custom Properties)
- Flexbox et Grid Layout
- Animations et transitions
- Gradients et effets visuels
- Design responsive avec Media Queries
- Mobile-first approach

### JavaScript
- Manipulation du DOM
- Gestion des événements
- Validation de formulaires
- Quiz interactif avec calcul de score
- Navigation mobile
- Animations au scroll
- Intersection Observer API

## 🎨 Design

### Palette de Couleurs
- **Primaire** : Violet/Bleu (HSL 250, 85%, 60%)
- **Accent** : Rose/Magenta (HSL 320, 80%, 55%)
- **Fond** : Gris foncé avec nuances
- **Texte** : Blanc et nuances de gris

### Typographie
- **Police principale** : Inter (Google Fonts)
- **Police d'affichage** : Outfit (Google Fonts)
- Hiérarchie claire des titres
- Tailles responsives

### Effets Visuels
- Gradients modernes
- Ombres et profondeur
- Animations fluides
- Hover effects
- Glassmorphism subtil

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à tous les écrans :
- **Desktop** : > 968px
- **Tablet** : 768px - 968px
- **Mobile** : < 768px

### Adaptations Mobile
- Menu hamburger
- Navigation verticale
- Grilles adaptatives
- Images optimisées
- Touch-friendly

## ✨ Points Forts

1. **Design Moderne** : Interface élégante avec animations fluides
2. **Performance** : Code optimisé et chargement rapide
3. **Accessibilité** : Respect des standards WCAG
4. **SEO** : Meta tags et structure sémantique
5. **Interactivité** : Quiz fonctionnel et formulaires validés
6. **Responsive** : Parfaitement adapté à tous les écrans

## 🚀 Installation et Utilisation

### Méthode 1 : Ouverture Locale
1. Télécharger ou cloner le projet
2. Ouvrir `index.html` dans un navigateur web moderne
3. Naviguer à travers les différentes pages

### Méthode 2 : Serveur Local
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrir `http://localhost:8000` dans le navigateur.

## 📊 Captures d'Écran

### Page d'Accueil
![Page d'accueil](screenshots/home.png)
*Hero section avec présentation et navigation*

### Page Compétences
![Compétences](screenshots/competences.png)
*Barres de progression et catégories de compétences*

### Page Expériences
![Expériences](screenshots/experiences.png)
*Timeline des expériences professionnelles*

### Page Passions
![Passions](screenshots/passions.png)
*Présentation des passions et loisirs*

### Quiz Interactif
![Quiz](screenshots/quiz.png)
*Interface du quiz avec questions et résultats*

### Page Contact
![Contact](screenshots/contact.png)
*Formulaire de contact et informations*

## 🌐 Hébergement GitHub Pages

Pour héberger le site sur GitHub Pages :

1. Créer un repository sur GitHub
2. Pousser le code :
```bash
git init
git add .
git commit -m "Initial commit - Portfolio personnel"
git branch -M main
git remote add origin https://github.com/votre-username/portfolio.git
git push -u origin main
```

3. Activer GitHub Pages dans les paramètres du repository
4. Le site sera accessible à : `https://votre-username.github.io/portfolio/`

## 📝 Personnalisation

Pour personnaliser ce site pour votre propre usage :

1. **Informations personnelles** : Modifier le nom, email, téléphone dans tous les fichiers HTML
2. **Photo de profil** : Remplacer `images/profile.jpg`
3. **Diplômes** : Remplacer les images dans `images/diplome-*.jpg`
4. **Réseaux sociaux** : Mettre à jour les liens dans `index.html`
5. **Couleurs** : Modifier les variables CSS dans `css/style.css`
6. **Contenu** : Adapter les textes selon votre parcours

## 🔧 Améliorations Futures

- [ ] Ajouter un mode sombre/clair
- [ ] Intégrer un backend pour le formulaire de contact
- [ ] Ajouter plus de projets avec galerie
- [ ] Créer un blog technique
- [ ] Ajouter des animations plus avancées
- [ ] Intégrer Google Analytics
- [ ] Optimiser les images (WebP, lazy loading)
- [ ] Ajouter un système de traduction (FR/EN)

## 📄 Licence

Ce projet est créé à des fins éducatives dans le cadre du cours de Programmation Web I à l'IIT.

## 👤 Auteur

**Zied Cherif**
- Email : zied.cherif@example.com
- LinkedIn : [Zied Cherif](https://linkedin.com/in/ziedcherif)
- GitHub : [ZiedCherif](https://github.com/ZiedCherif)

## 🙏 Remerciements

- Institut International de Technologie (IIT)
- Professeur de Programmation Web I
- Google Fonts pour les polices
- Communauté des développeurs web

---

**Date de création** : Novembre 2024  
**Dernière mise à jour** : Novembre 2024  
**Version** : 1.1.0
