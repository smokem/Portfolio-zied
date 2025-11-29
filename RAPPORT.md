# RAPPORT DE PROJET
## Site Web Personnel - Portfolio

---

### INFORMATIONS GÉNÉRALES

**Titre du projet** : Création d'un site web personnel  
**Cours** : Programmation Web I  
**Étudiant** : [Votre Nom]  
**Date** : Novembre 2024  
**Institution** : Institut International de Technologie (IIT)

---

## 1. INTRODUCTION

Ce rapport présente le projet de création d'un site web personnel réalisé dans le cadre du cours de Programmation Web I. Le site a pour objectif de présenter mon parcours académique, mes compétences techniques, mes expériences professionnelles et mes passions à travers une interface web moderne et professionnelle.

---

## 2. ARBORESCENCE DU PROJET

### 2.1 Structure des Fichiers

```
Portfolio-Projet/
│
├── index.html                  # Page d'accueil avec hero section
├── parcours.html               # Parcours académique et diplômes
├── competences.html            # Compétences informatiques
├── experiences.html            # Stages et expériences professionnelles
├── manifestations.html         # Événements et formations
├── matieres.html              # Matières étudiées et projets
├── passions.html              # Passions, loisirs et qualités
├── quiz.html                  # Quiz interactif (12 questions)
├── contact.html               # Formulaire de contact
├── temoignage.html            # Témoignage sur l'IIT
│
├── css/
│   ├── style.css              # Styles principaux (variables, layout, composants)
│   └── pages.css              # Styles spécifiques aux pages internes
│
├── js/
│   ├── main.js                # JavaScript principal (navigation, animations)
│   └── quiz.js                # Logique du quiz (calcul score, validation)
│
├── images/
│   ├── profile.jpg            # Photo de profil
│   ├── diplome-licence.jpg    # Diplôme de licence
│   ├── diplome-bac.jpg        # Diplôme de baccalauréat
│   └── event1-6.jpg           # Photos des événements
│
├── README.md                  # Documentation technique complète
└── .gitignore                 # Fichier d'exclusion Git
```

### 2.2 Organisation des Dossiers

**Dossier CSS** : Contient deux fichiers CSS séparés pour une meilleure organisation
- `style.css` : Variables CSS, styles de base, composants réutilisables
- `pages.css` : Styles spécifiques aux pages internes (timeline, cartes, formulaires)

**Dossier JS** : Scripts JavaScript modulaires
- `main.js` : Fonctionnalités communes (navigation mobile, animations)
- `quiz.js` : Logique spécifique au quiz interactif

**Dossier Images** : Toutes les ressources visuelles du site
- Photos de profil et diplômes
- Images des événements et manifestations

---

## 3. DESCRIPTION DES PAGES

### 3.1 Page d'Accueil (index.html)

**Contenu** :
- Hero section avec titre animé et photo de profil
- Biographie succincte
- Statistiques (années d'études, projets, technologies)
- Cartes de navigation vers les sections principales
- Liens vers les réseaux sociaux (GitHub, LinkedIn, Twitter, Email)

**Éléments techniques** :
- Balises sémantiques : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Animations CSS (fadeIn, pulse, bounce)
- Grid layout pour les cartes
- SVG icons pour les icônes

### 3.2 Parcours Académique (parcours.html)

**Contenu** :
- Timeline verticale interactive
- Licence en Informatique (2021-2024)
- Baccalauréat Sciences Mathématiques (2020-2021)
- Certifications professionnelles
- Images des diplômes

**Éléments techniques** :
- Timeline CSS avec pseudo-éléments
- Images responsive avec lazy loading
- Cartes de certifications en grid
- Hover effects sur les éléments

### 3.3 Compétences (competences.html)

**Contenu** :
- 6 catégories de compétences :
  1. Développement Web (HTML, CSS, JavaScript, React, Node.js, PHP)
  2. Langages de Programmation (Java, Python, C++, C#)
  3. Bases de Données (MySQL, PostgreSQL, MongoDB, Oracle)
  4. Frameworks & Bibliothèques (Spring Boot, Django, Bootstrap, jQuery)
  5. Outils & Environnements (Git, VS Code, IntelliJ, Eclipse)
  6. Méthodologies & Concepts (Agile, UML, Design Patterns, REST API)

**Éléments techniques** :
- Barres de progression animées
- Niveaux de maîtrise (Expert, Avancé, Intermédiaire, Débutant)
- Grid responsive
- Animations au scroll avec Intersection Observer

### 3.4 Expériences (experiences.html)

**Contenu** :
- Stage de Développement Web (Été 2023, 2 mois)
- Stage en Développement Logiciel (Été 2022, 6 semaines)
- Projet Freelance E-commerce (2023, 3 mois)
- Bénévolat - Formateur en Informatique (2022-Présent)

**Éléments techniques** :
- Cartes d'expérience avec hover effects
- Listes d'objectifs et réalisations
- Icônes SVG personnalisées
- Layout responsive

### 3.5 Manifestations (manifestations.html)

**Contenu** :
- Galerie de 6 événements avec photos
- Hackathon National 2023 (2ème place)
- Formation Certifiante Cloud Computing
- Conférence Internationale Tech Summit
- Workshops et séminaires

**Éléments techniques** :
- Galerie d'images avec overlay
- Aspect ratio 16:9 maintenu
- Hover effects avec transitions
- Grid responsive

### 3.6 Matières & Projets (matieres.html)

**Contenu** :
- Matières étudiées (Programmation Web, BDD, POO, Réseaux, Génie Logiciel, Sécurité)
- Projets réalisés :
  1. Plateforme E-learning (React + Node.js)
  2. Application de Gestion de Stock (Java)
  3. Site Web Portfolio (HTML/CSS/JS)
  4. API REST pour Blog (Express.js)

**Éléments techniques** :
- Cartes de matières avec icônes
- Descriptions détaillées des projets
- Technologies utilisées listées
- Layout en colonnes

### 3.7 Passions (passions.html)

**Contenu** :
- 6 passions : Football, Lecture, Jeux Vidéo, Musique, Course à Pied, Voyages
- 6 qualités : Persévérance, Esprit d'Équipe, Organisation, Créativité, Curiosité, Attention aux Détails
- Section "Ma Philosophie"

**Éléments techniques** :
- Cartes avec emojis
- Grid adaptative
- Section philosophie mise en valeur
- Hover effects

### 3.8 Quiz (quiz.html)

**Contenu** :
- **12 questions** sur le développement web
- Questions sur HTML, CSS, JavaScript, protocoles, Git
- Calcul automatique du score
- Affichage des réponses correctes
- Messages personnalisés selon le résultat

**Éléments techniques** :
- Formulaire HTML avec radio buttons
- JavaScript pour validation et calcul
- Affichage dynamique des résultats
- Pourcentage de réussite
- Bouton "Recommencer"

**Exemple de questions** :
1. Que signifie HTML ?
2. Quelle balise HTML est utilisée pour créer un lien ?
3. Quelle propriété CSS change la couleur du texte ?
4. Comment déclare-t-on une variable en JavaScript (ES6+) ?
5. Quel système de gestion de versions est le plus populaire ?
...et 7 autres questions

### 3.9 Contact (contact.html)

**Contenu** :
- Formulaire avec champs : Nom, Email, Téléphone, Sujet, Message
- Validation HTML5
- Message de confirmation
- Informations de contact alternatives (Email, Téléphone, LinkedIn)

**Éléments techniques** :
- Formulaire HTML complet
- Validation côté client
- JavaScript pour gestion de soumission
- Message de succès animé
- Select avec options prédéfinies

### 3.10 Témoignage IIT (temoignage.html)

**Contenu** :
- Témoignage personnel détaillé
- Points forts de l'IIT (6 aspects)
- Ce que l'IIT m'a apporté (8 points)
- Recommandation 5 étoiles

**Éléments techniques** :
- Sections bien structurées
- Cartes de points forts
- Mise en valeur de la recommandation
- Design premium avec gradients

---

## 4. TECHNOLOGIES UTILISÉES

### 4.1 HTML5

**Balises sémantiques utilisées** :
- `<header>` : En-têtes de page et sections
- `<nav>` : Navigation principale
- `<main>` : Contenu principal
- `<section>` : Sections thématiques
- `<article>` : Contenus autonomes (cartes, expériences)
- `<footer>` : Pied de page
- `<aside>` : Contenus complémentaires

**Autres éléments** :
- Formulaires avec validation (`required`, `type="email"`, etc.)
- Attributs ARIA pour l'accessibilité
- Meta tags pour le SEO
- Lazy loading pour les images

### 4.2 CSS3

**Techniques avancées** :
- **Variables CSS** : Palette de couleurs, espacements, typographie
- **Flexbox** : Navigation, cartes, layouts horizontaux
- **Grid Layout** : Galeries, grilles de compétences
- **Animations** : fadeIn, slideIn, pulse, bounce
- **Transitions** : Hover effects fluides
- **Gradients** : Arrière-plans et boutons
- **Media Queries** : Responsive design (desktop, tablet, mobile)

**Système de design** :
```css
:root {
    --primary-500: hsl(250, 85%, 50%);
    --accent-500: hsl(320, 80%, 45%);
    --spacing-md: 1.5rem;
    --font-size-xl: 1.25rem;
    --radius-lg: 0.75rem;
    --transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 4.3 JavaScript

**Fonctionnalités implémentées** :
- Navigation mobile (hamburger menu)
- Scroll effects sur la navbar
- Smooth scrolling
- Intersection Observer pour animations
- Quiz interactif avec calcul de score
- Validation de formulaire
- Gestion des événements

**Code du Quiz** :
```javascript
// Réponses correctes
const quizAnswers = {
    q1: 'a', q2: 'b', q3: 'b', ...
};

// Calcul du score
for (let question in quizAnswers) {
    if (selectedAnswer.value === quizAnswers[question]) {
        score++;
    }
}

// Affichage des résultats
const percentage = Math.round((score / totalQuestions) * 100);
```

---

## 5. DESIGN ET ERGONOMIE

### 5.1 Palette de Couleurs

**Couleurs principales** :
- Primaire : Violet/Bleu (#6366F1)
- Accent : Rose/Magenta (#EC4899)
- Fond : Gris foncé (#0F0F14)
- Texte : Blanc (#F9FAFB)

**Gradients** :
- Primaire : `linear-gradient(135deg, #6366F1 0%, #EC4899 100%)`
- Surface : `linear-gradient(135deg, #1A1A20 0%, #14141A 100%)`

### 5.2 Typographie

**Polices** :
- Titres : Outfit (Google Fonts)
- Corps : Inter (Google Fonts)
- Fallback : -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

**Hiérarchie** :
- H1 : 4rem (64px)
- H2 : 2.5rem (40px)
- H3 : 2rem (32px)
- Body : 1rem (16px)

### 5.3 Responsive Design

**Breakpoints** :
- Desktop : > 968px
- Tablet : 768px - 968px
- Mobile : < 768px

**Adaptations** :
- Navigation hamburger sur mobile
- Grilles en une colonne sur petit écran
- Tailles de police réduites
- Espacements ajustés
- Images responsive

---

## 6. FONCTIONNALITÉS INTERACTIVES

### 6.1 Navigation

- Menu fixe en haut de page
- Effet de transparence au scroll
- Lien actif mis en évidence
- Menu mobile avec animation

### 6.2 Animations

- Fade in au chargement
- Slide in au scroll
- Hover effects sur les cartes
- Pulse sur la photo de profil
- Bounce sur l'indicateur de scroll

### 6.3 Quiz Interactif

- 12 questions à choix multiples
- Validation de toutes les réponses
- Calcul automatique du score
- Affichage du pourcentage
- Liste des réponses correctes
- Messages personnalisés selon le score :
  - ≥ 90% : "Excellent !"
  - ≥ 70% : "Très bien !"
  - ≥ 50% : "Pas mal !"
  - < 50% : "Continuez vos efforts !"

### 6.4 Formulaire de Contact

- Validation HTML5
- Champs requis marqués
- Types de champs appropriés (email, tel)
- Select pour le sujet
- Textarea pour le message
- Message de confirmation après envoi

---

## 7. ACCESSIBILITÉ ET SEO

### 7.1 Accessibilité

- Balises sémantiques HTML5
- Attributs ARIA (aria-label)
- Textes alternatifs pour les images
- Contraste de couleurs suffisant
- Navigation au clavier possible
- Focus visible sur les éléments interactifs

### 7.2 SEO

- Meta description sur chaque page
- Titres de page uniques et descriptifs
- Structure de titres hiérarchique (H1 → H6)
- URLs descriptives
- Images optimisées avec attribut alt
- Liens internes cohérents

---

## 8. TESTS ET COMPATIBILITÉ

### 8.1 Navigateurs Testés

- ✅ Google Chrome (dernière version)
- ✅ Mozilla Firefox (dernière version)
- ✅ Microsoft Edge (dernière version)
- ✅ Safari (dernière version)

### 8.2 Appareils Testés

- ✅ Desktop (1920x1080, 1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667, 414x896)

### 8.3 Validation

- ✅ HTML5 valide (W3C Validator)
- ✅ CSS3 valide (W3C CSS Validator)
- ✅ JavaScript sans erreurs (Console)
- ✅ Responsive sur tous les écrans

---

## 9. HÉBERGEMENT

### 9.1 GitHub Repository

Le code source est hébergé sur GitHub :
- Repository : `https://github.com/[votre-username]/portfolio`
- Branch principale : `main`

### 9.2 GitHub Pages

Le site est déployé sur GitHub Pages :
- URL : `https://[votre-username].github.io/portfolio/`
- Mise à jour automatique à chaque push

### 9.3 Commandes Git

```bash
# Initialisation
git init
git add .
git commit -m "Initial commit - Portfolio personnel"

# Connexion au repository distant
git remote add origin https://github.com/[username]/portfolio.git
git branch -M main
git push -u origin main
```

---

## 10. CONCLUSION

Ce projet de site web personnel a permis de mettre en pratique l'ensemble des connaissances acquises durant le cours de Programmation Web I. Le site répond à tous les critères demandés :

✅ **10 pages HTML** avec contenu pertinent  
✅ **Fichiers CSS** séparés et bien organisés  
✅ **JavaScript** pour interactivité (quiz, navigation, animations)  
✅ **Balises sémantiques** HTML5 utilisées partout  
✅ **Design moderne** et professionnel  
✅ **Responsive** sur tous les appareils  
✅ **Quiz fonctionnel** avec 12 questions  
✅ **Formulaire de contact** complet  
✅ **Images** intégrées (diplômes, événements)  
✅ **Documentation** complète (README)

Le site est prêt pour l'hébergement sur GitHub Pages et peut servir de portfolio professionnel réel.

---

## ANNEXES

### A. Captures d'Écran

*(Les captures d'écran de chaque page sont disponibles dans le dossier screenshots/)*

1. Page d'accueil - Hero section
2. Parcours académique - Timeline
3. Compétences - Barres de progression
4. Expériences - Cartes détaillées
5. Manifestations - Galerie d'événements
6. Matières - Projets réalisés
7. Passions - Loisirs et qualités
8. Quiz - Interface interactive
9. Contact - Formulaire
10. Témoignage - Page IIT

### B. Statistiques du Projet

- **Lignes de code HTML** : ~1500
- **Lignes de code CSS** : ~1200
- **Lignes de code JavaScript** : ~200
- **Nombre de fichiers** : 15
- **Nombre d'images** : 9
- **Taille totale** : ~2 MB

### C. Temps de Développement

- Planification et design : 2 heures
- Développement HTML : 4 heures
- Développement CSS : 3 heures
- Développement JavaScript : 2 heures
- Tests et ajustements : 2 heures
- Documentation : 1 heure
- **Total** : ~14 heures

---

**Fin du rapport**

Date : Novembre 2024  
Étudiant : [Votre Nom]  
Cours : Programmation Web I  
Institution : Institut International de Technologie (IIT)
