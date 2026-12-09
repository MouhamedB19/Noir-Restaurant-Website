# NOIR — Site vitrine d'un restaurant gastronomique

Site vitrine one-page pour **NOIR**, un restaurant gastronomique parisien fictif. Projet personnel réalisé en React pour s'entraîner sur la structure de composants, les animations au scroll et le responsive.

Direction artistique : fond noir, touches dorées, typographies élégantes (Cormorant Garamond pour les titres, Manrope pour le texte).

## Aperçu

Le site est découpé en sections, toutes sur une seule page :

| # | Section | Contenu |
|---|---------|---------|
| – | **Hero** | Image plein écran, titre, accroche et lien vers la carte |
| 01 | **Notre philosophie** | Texte de présentation + photo d'un plat |
| 02 | **Les créations du chef** | Galerie masonry (5 créations) avec overlay au survol |
| 03 | **Expériences** | 3 cartes : Dîner signature, À la table du chef, Dîner privé |
| 04 | **Réservations** | Formulaire (date, convives, heure, occasion) + image |
| – | **Footer** | Navigation, contact, horaires, réseaux, mentions légales |

## Fonctionnalités

- Animations d'apparition au scroll (`IntersectionObserver`)
- Animations déclenchées seulement quand l'image est chargée (pas de "pop" au chargement)
- Galerie masonry en CSS columns, avec overlay au survol sur desktop et description courte affichée sous l'image sur mobile
- Menu burger sur mobile (breakpoint à 768px)
- Infos du restaurant (adresse, téléphone, horaires…) lues depuis des variables d'environnement
- Année du copyright calculée automatiquement

## Stack technique

- [React 19](https://react.dev)
- [Vite 8](https://vite.dev) avec `@vitejs/plugin-react`
- [Oxlint](https://oxc.rs) pour le lint
- CSS classique (un fichier par section, variables CSS globales)

## Installation

Prérequis : Node.js `^20.19.0` ou `>=22.12.0`.

```bash
# 1. Cloner le dépôt
git clone <url-du-repo>
cd noirrestaurant

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env (voir section suivante)

# 4. Lancer le serveur de dev
npm run dev
```

## Variables d'environnement

Crée un fichier `.env` à la racine (il est ignoré par Git) :

```env
VITE_RESTAURANT_ADRESSE=12 rue Exemple, 75000 Paris
VITE_RESTAURANT_PHONE=01 23 45 67 89
VITE_RESTAURANT_MAIL=contact@noir-restaurant.fr
VITE_RESTAURANT_JOURS_HORAIRES=Mardi - Samedi
VITE_RESTAURANT_HEURES_HORAIRES=19h00 - 23h00
```

> Ces variables sont utilisées dans le `Footer`. Elles sont intégrées au build : ne mets jamais d'information secrète dedans.

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement avec HMR |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Lance Oxlint |

## Structure du projet

```
src/
├── assets/                     # Images (hero, plats, expériences, réservation)
├── components/
│   ├── Header.jsx              # Barre de navigation + bouton burger
│   ├── Hero.jsx
│   ├── Philosophy.jsx
│   ├── Creations.jsx
│   ├── Experiences.jsx
│   ├── Reservation.jsx
│   ├── Footer.jsx
│   ├── composants_reutilisables/
│   │   ├── BoutonDore.jsx      # Bouton principal doré
│   │   ├── BricMasonry.jsx     # Carte de la galerie créations
│   │   ├── BricExperiences.jsx # Carte d'une expérience
│   │   ├── InfosOverlay.jsx    # InfosOverlay (desktop) + InfosBric (mobile)
│   │   ├── Decouvrir.jsx       # Lien avec flèche
│   │   ├── MenuBurger.jsx      # Menu mobile
│   │   └── TitreSection.jsx    # Titre numéroté de section
│   └── fonctions_utilitaires/
│       ├── useReveal.js        # Hook : apparition au scroll
│       ├── useLoaded.js        # Hook : image chargée ou non
│       └── Temps.jsx           # Helpers de date
├── styles/                     # Un fichier CSS par section + index.css global
├── App.jsx
└── main.jsx
```

## Hooks maison

### `useReveal()`

Observe un élément avec un `IntersectionObserver` (seuil à 50 %). Dès qu'il est visible, `visible` passe à `true` et l'observation s'arrête (l'animation ne se rejoue pas).

```jsx
const [ref, visible] = useReveal();
<div ref={ref} className={visible ? "animation-bottom" : ""}>...</div>
```

### `useLoaded(src)`

Précharge une image et renvoie `true` quand elle est chargée. Permet de lancer l'animation seulement quand l'image est prête.

```jsx
const loaded = useLoaded(image);
```

## Design

Les couleurs et polices sont définies comme variables CSS dans `src/styles/index.css` :

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--noir` | `#0B0B0A` | Fond principal |
| `--noir_charbon` | `#151412` | Sections secondaires |
| `--doree` | `#C9A227` | Accent doré |
| `--doree_hover` | `#E2C15B` | Hover des boutons |
| `--blanc_ivoire` | `#F4F0E8` | Texte principal |
| `--gris` | `#918C83` | Texte secondaire |

Animations disponibles : `animation-bottom`, `animation-left`, `animation-right`.

## Pistes d'amélioration

- [ ] Ajouter des `id` aux sections pour que la navigation (header et footer) scrolle vraiment vers elles
- [ ] Rendre le formulaire de réservation fonctionnel (état contrôlé avec `useState`, validation, envoi)
- [ ] Charger les polices Cormorant Garamond et Manrope (Google Fonts ou fichiers locaux)
- [ ] Ajouter des textes `alt` pertinents sur les images (accessibilité)
- [ ] Renseigner les liens Instagram et mentions légales
- [ ] Mettre en place le déploiement (Vercel, Netlify…)

## Auteur

Projet réalisé par **Mouhamed**, étudiant en L3 MIAGE à l'UHA.
