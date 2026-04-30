# La Maison Jungle — Guide pour débutants React

> Ce document est écrit pour quelqu'un qui découvre React pour la première fois.
> On part de zéro, on avance lentement, et chaque concept est expliqué avec
> des analogies du quotidien avant de montrer le code.

---

## Sommaire

1. [C'est quoi ce projet ?](#1-cest-quoi-ce-projet-)
2. [Rappel rapide : comment marche un site web ?](#2-rappel-rapide--comment-marche-un-site-web-)
3. [Pourquoi React existe](#3-pourquoi-react-existe)
4. [Les outils du projet](#4-les-outils-du-projet)
5. [La structure des fichiers](#5-la-structure-des-fichiers)
6. [Le code, fichier par fichier](#6-le-code-fichier-par-fichier)
7. [Les deux concepts fondamentaux de React](#7-les-deux-concepts-fondamentaux-de-react)
8. [Lancer le projet](#8-lancer-le-projet)

> **Avancement :** le projet affiche maintenant une bannière avec image, un panier statique, et une liste de plantes générée automatiquement depuis un tableau.

---

## 1. C'est quoi ce projet ?

**La Maison Jungle** est un site web sur les plantes d'intérieur, construit avec **React**.

L'objectif n'est pas de finir le site — c'est d'**apprendre React** en le construisant
pas à pas. Chaque nouveauté introduite dans le code a pour but d'enseigner un concept.

Le site affiche maintenant une **bannière** avec une image et un titre, un **panier**
avec des articles et un total calculé, et une **liste de plantes** générée automatiquement
depuis un tableau JavaScript.

---

## 2. Rappel rapide : comment marche un site web ?

Avant de parler de React, il faut avoir un modèle mental clair de ce qui se passe
quand tu ouvres un site dans ton navigateur.

### Les trois langages du navigateur

Le navigateur (Chrome, Firefox, Safari...) ne comprend que trois langages :

| Langage | Son rôle | Analogie |
|---------|----------|----------|
| **HTML** | La structure — ce qui existe sur la page | Le squelette d'une maison (murs, fenêtres, portes) |
| **CSS** | L'apparence — comment ça ressemble | La peinture, le mobilier, la décoration |
| **JavaScript** | Le comportement — ce qui bouge et réagit | L'électricité, la plomberie, les interrupteurs |

Un site web classique, c'est juste ces trois fichiers que le serveur envoie au navigateur.

### Ce qui se passe quand tu cliques sur un lien

```
1. Tu tapes une adresse dans le navigateur
2. Le navigateur contacte un serveur sur internet
3. Le serveur envoie un fichier HTML (+ CSS + JavaScript)
4. Le navigateur lit ces fichiers et affiche la page
```

Si tu cliques sur un autre lien, le navigateur recommence depuis le début :
il recontacte le serveur, qui renvoie une nouvelle page, et tout est réaffiché.

C'est le web "classique". C'est simple, mais à chaque clic la page entière
disparaît et se recharge — ce qui donne cette impression de clignotement.

---

## 3. Pourquoi React existe

### Le problème avec le web classique

Imagine une application comme Google Maps. Si à chaque fois que tu déplaçais la carte,
la page entière se rechargait... ce serait inutilisable. Pareil pour Facebook : si
"aimer" un post rechargait toute la page, personne ne l't'utiliserait.

Ces applications ont besoin de **modifier des parties de la page sans tout recharger**.

### La solution : une page qui se met à jour toute seule

React permet de créer des pages qui se comportent comme des **applications** :
- Tu cliques sur un bouton → seul ce bouton change, le reste de la page reste intact.
- Tu soumets un formulaire → seul le résultat s'affiche, sans rechargement.
- Tu ouvres un menu → il apparaît instantanément, sans aller demander quoi que ce
  soit au serveur.

### L'idée centrale de React : les composants

React t'oblige à penser ton interface comme un **assemblage de briques**.

Imagine que tu construis une page avec des LEGO :

```
Page entière
├── Bannière          ← une brique
├── Liste de plantes  ← une brique
│   ├── Carte plante  ← une brique plus petite
│   ├── Carte plante
│   └── Carte plante
└── Pied de page      ← une brique
```

Chaque brique (qu'on appelle **composant**) :
- Est indépendante
- Peut être réutilisée autant de fois qu'on veut
- Gère son propre affichage

Dans ce projet, on a déjà un premier composant : `Banner`.

---

## 4. Les outils du projet

Avant de regarder le code, voici les outils qui gravitent autour du projet.
Tu n'as pas besoin de tout maîtriser — juste de savoir à quoi ça sert.

### React

**React** est une bibliothèque JavaScript créée par Meta (Facebook).
C'est l'outil principal — celui qu'on apprend ici.

Il ne fonctionne pas seul : il a besoin de Vite pour "tourner" dans le navigateur.

### Vite

**Vite** est l'atelier qui fait fonctionner le projet.

Problème : le navigateur ne comprend pas certaines choses qu'on écrit dans React
(notamment le JSX, expliqué plus bas). Vite traduit tout ça automatiquement en
langage que le navigateur comprend.

Il fait deux choses :
- **En mode développement** : il démarre un serveur sur ton ordinateur et met à jour
  le navigateur automatiquement chaque fois que tu sauvegardes un fichier.
- **En mode production** : il prépare tous les fichiers pour les mettre en ligne.

Analogie : Vite est comme un **interprète en temps réel**. Tu parles React, il traduit
en JavaScript pur pour le navigateur, instantanément.

### npm

**npm** est le gestionnaire de paquets. C'est lui qui télécharge React, Vite, et toutes
les bibliothèques nécessaires sur ton ordinateur.

Tu n'interagis avec npm qu'à travers quelques commandes (`npm install`, `npm run dev`).

### JSX — le "HTML dans JavaScript"

C'est l'une des choses les plus surprenantes quand on découvre React.
En React, on écrit le contenu HTML **directement dans le JavaScript** :

```jsx
// Ceci est du JSX — ça ressemble à du HTML mais c'est dans un fichier .jsx
function Banner() {
  return <h1>Bienvenue à la maison</h1>
}
```

Au premier coup d'oeil ça paraît bizarre — on a toujours appris que HTML et JavaScript
sont des fichiers séparés. Mais React mélange les deux volontairement, car un composant
et son contenu sont intimement liés.

> **Important :** JSX n'est pas du vrai HTML. C'est du JavaScript déguisé.
> Vite le transforme en vrai JavaScript avant de l'envoyer au navigateur.

Deux différences à retenir par rapport au HTML classique :
- `class` → s'écrit `className` (car `class` est un mot réservé en JavaScript)
- Les variables JavaScript s'écrivent entre accolades : `<h1>{monTitre}</h1>`

---

## 5. La structure des fichiers

```
la-maison-jungle/
│
├── index.html              ← La page HTML de départ (presque vide)
├── package.json            ← La liste des outils et bibliothèques du projet
├── vite.config.js          ← La configuration de Vite
│
├── public/                 ← Fichiers accessibles directement (images, icônes)
│   └── favicon.svg         ← L'icône dans l'onglet du navigateur
│
├── src/                    ← Tout le code que TU écris
│   ├── main.jsx            ← Le point de départ — "allume" React
│   ├── App.jsx             ← Le composant principal — assemble tous les composants
│   ├── App.css             ← Les styles du composant App
│   ├── index.css           ← Les styles globaux de toute l'application
│   │
│   ├── components/         ← Les composants réutilisables que tu crées
│   │   ├── Banner.jsx      ← Bannière avec image et titre
│   │   ├── Cart.jsx        ← Panier avec articles et total calculé
│   │   ├── ShoppingList.jsx← Liste de plantes générée depuis un tableau
│   │   └── style/          ← Les fichiers CSS propres à chaque composant
│   │       ├── Banner.module.css
│   │       ├── Cart.css
│   │       └── ShoppingList.css
│   │
│   └── assets/             ← Les images utilisées dans le code
│       ├── hero.png
│       ├── unsplash.jpg    ← Photo utilisée dans la bannière
│       ├── react.svg
│       └── vite.svg
│
└── node_modules/           ← Les bibliothèques téléchargées par npm
                               (ne jamais modifier ce dossier)
```

### Ce qui compte pour l'instant

Au quotidien, tu ne touches qu'aux fichiers dans `src/` :

- `src/App.jsx` → le composant principal
- `src/components/` → les composants que tu crées
- `src/index.css` et `src/App.css` → les styles

Les autres fichiers (`package.json`, `vite.config.js`, etc.) sont configurés une fois
pour toutes et tu n'auras presque jamais besoin d'y revenir.

---

## 6. Le code, fichier par fichier

### `index.html` — La page de départ

```html
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
```

Ce fichier est volontairement **vide**. Il contient juste :
- Une `<div id="root">` vide — c'est le "trou" où React va tout injecter.
- Une balise `<script>` qui charge `main.jsx` et lance React.

C'est tout. React s'occupe du reste.

---

### `src/main.jsx` — L'interrupteur qui allume React

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Ce fichier fait une seule chose : **brancher React sur la page HTML**.

Ligne par ligne :

**`import App from './App.jsx'`**
Il importe le composant principal `App`. `import` est le mot-clé JavaScript pour
dire "va chercher ce fichier et mets-le à disposition ici".

**`createRoot(document.getElementById('root'))`**
Il trouve la `<div id="root">` dans `index.html` et dit à React :
"tu vas t'installer à l'intérieur de cette div".

**`.render(<StrictMode><App /></StrictMode>)`**
Il injecte le composant `App` dans cette div. À partir de là, React prend le contrôle
et affiche tout ce que `App` retourne.

**`StrictMode`** est un outil de développement invisible : il n'affiche rien, mais il
active des avertissements supplémentaires dans la console pour signaler les erreurs
potentielles plus tôt. Tu peux l'ignorer pour l'instant.

---

### `src/App.jsx` — Le composant principal

```jsx
import './App.css'

import Banner from './components/Banner'
import Cart from './components/Cart'
import ShoppingList from './components/ShoppingList'

function App() {
  return (
    <>
      <Banner />
      <Cart />
      <ShoppingList />
    </>
  )
}

export default App
```

`App` est le composant "parent" — celui qui contient tous les autres.
Il importe et assemble les trois composants : `Banner`, `Cart` et `ShoppingList`.

**`<>`...`</>`— le fragment**

En JSX, un composant ne peut retourner **qu'un seul élément racine**.
Les chevrons vides `<>...</>` sont un "emballage invisible" : ils permettent de
regrouper plusieurs éléments sans ajouter une `<div>` inutile dans la page.

```jsx
// ❌ Interdit : deux éléments côte à côte sans parent
return (
  <Banner />
  <Cart />
)

// ✅ Correct : enveloppés dans un fragment
return (
  <>
    <Banner />
    <Cart />
  </>
)
```

**`export default App`**

Pour qu'un autre fichier puisse utiliser ce composant (`import App from './App.jsx'`),
il faut l'exporter. C'est comme "rendre public" ce composant pour que le reste
du projet puisse y accéder.

---

### `src/components/Banner.jsx` — La bannière avec image

```jsx
import styles from './style/Banner.module.css'
import unsplashImage from '../assets/unsplash.jpg'

const Banner = () => {
    const title = "Bienvenue à la maison"

    return (
        <div className={styles.banner}>
            <img src={unsplashImage} alt="bannière" />
            <h1 className={styles.bannerTitle}>{title}</h1>
        </div>
    )
}

export default Banner
```

Ce composant illustre plusieurs concepts nouveaux.

**Importer une image**

```jsx
import unsplashImage from '../assets/unsplash.jpg'
```

En React, les images s'importent comme des modules JavaScript. Vite s'occupe de les
optimiser et les intégrer dans le projet. Ensuite on utilise la variable comme valeur
de l'attribut `src` : `<img src={unsplashImage} />`.

**Variable locale dans un composant**

```jsx
const title = "Bienvenue à la maison"
```

On peut déclarer des variables JavaScript à l'intérieur d'un composant, avant le `return`.
Pour les afficher dans le JSX, on les met entre accolades : `{title}`.

**CSS Modules — styles isolés par composant**

```jsx
import styles from './style/Banner.module.css'
// ...
<div className={styles.banner}>
<h1 className={styles.bannerTitle}>
```

Les **CSS Modules** sont une façon d'écrire du CSS qui ne s'applique qu'à un seul
composant, sans risque d'entrer en conflit avec les styles d'un autre composant.

La différence avec le CSS classique :

| CSS classique | CSS Modules |
|--------------|-------------|
| `import './Banner.css'` | `import styles from './Banner.module.css'` |
| `className="banner"` | `className={styles.banner}` |
| La classe `.banner` est globale | La classe est automatiquement renommée en quelque chose d'unique |

Concrètement, si tu inspectes la page dans le navigateur, tu verras que la classe
`banner` a été transformée en quelque chose comme `Banner_banner__xK2p1`. C'est
Vite qui génère ce nom unique pour éviter les collisions.

**La syntaxe fléchée et la majuscule**

`const Banner = () => ...` est équivalent à `function Banner() { ... }`.
La majuscule est **obligatoire** : React distingue ses composants des balises HTML
standard par la première lettre.

---

### `src/components/Cart.jsx` — Le panier

```jsx
import './style/Cart.css'

const Cart = () => {
    const montsera = 8
    const lierre = 12
    const bouquet = 9

    return (
        <div className="cart">
            <h2 className="cart-title">Voici votre panier</h2>
            <ul className="cart-list">
                <li className="cart-item">Montsera: {montsera} €</li>
                <li className="cart-item">Lierre: {lierre} €</li>
                <li className="cart-item">Bouquet de fleurs: {bouquet} €</li>
            </ul>
            <p className="cart-total">Total: {montsera + lierre + bouquet} €</p>
        </div>
    )
}

export default Cart
```

Ce composant illustre deux choses simples mais importantes.

**Des variables pour les prix**

```jsx
const montsera = 8
const lierre = 12
const bouquet = 9
```

On stocke les prix dans des variables plutôt qu'écrire les chiffres directement
dans le JSX. Avantage : si le prix change, on le modifie à un seul endroit.

**Calcul dans le JSX**

```jsx
<p>Total: {montsera + lierre + bouquet} €</p>
```

Les accolades `{}` acceptent n'importe quelle **expression** JavaScript, pas seulement
des variables. Ici on fait une addition directement dans le JSX — React affiche
le résultat calculé (`29`).

---

### `src/components/ShoppingList.jsx` — La liste de plantes

```jsx
import './style/ShoppingList.css'

const plantList = [
    { name: 'montsera',       category: 'classique', id: '1', isBestSale: true  },
    { name: 'ficus lyrata',   category: 'classique', id: '2', isBestSale: false },
    { name: 'pothos argenté', category: 'classique', id: '3', isBestSale: true  },
    { name: 'yucca',          category: 'classique', id: '4', isBestSale: false },
    // ...
]

const ShoppingList = () => {
    return (
        <ul>
            {
                plantList.map((plant) => (
                    <li key={plant.id}>{plant.name}</li>
                ))
            }
        </ul>
    )
}

export default ShoppingList
```

C'est le composant le plus riche en concepts nouveaux.

**Un tableau d'objets pour les données**

```js
const plantList = [
    { name: 'montsera', category: 'classique', id: '1', isBestSale: true },
    ...
]
```

Plutôt que d'écrire chaque `<li>` à la main, on stocke toutes les plantes dans un
**tableau d'objets**. Chaque objet représente une plante avec ses propriétés :
son nom, sa catégorie, son identifiant, et si c'est un best-seller.

C'est une pratique fondamentale en développement : **séparer les données du rendu**.
Si on veut ajouter une plante, on ajoute juste un objet au tableau — pas besoin de
toucher au JSX.

**`.map()` — transformer un tableau en liste JSX**

```jsx
plantList.map((plant) => (
    <li key={plant.id}>{plant.name}</li>
))
```

`.map()` est une méthode JavaScript qui **parcourt un tableau** et retourne un nouveau
tableau. Ici, pour chaque objet `plant`, elle retourne un élément `<li>`.

Résultat : React reçoit un tableau de `<li>` et les affiche tous.

Analogie : imagine une liste de courses écrite sur des fiches bristol. `.map()` prend
chaque fiche et la recopie sur un post-it de la même couleur — tu obtiens autant de
post-its que de fiches, avec le même contenu.

**La prop `key`**

```jsx
<li key={plant.id}>
```

Quand React affiche une liste générée avec `.map()`, il a besoin d'un identifiant
unique pour chaque élément : la prop `key`. Ça lui permet de savoir lequel a changé
si la liste est modifiée plus tard.

Règle : **toujours mettre une `key` unique sur les éléments d'une liste `.map()`**.
On utilise ici `plant.id` qui est unique pour chaque plante.

> Sans `key`, React affiche quand même la liste, mais il affiche un avertissement
> dans la console et les performances se dégradent si la liste change souvent.

---

### `src/index.css` — Les couleurs et le style global

Ce fichier définit les **variables CSS** — des sortes de "constantes de couleur"
utilisées dans toute l'application.

```css
:root {
  --text: #6b6375;       /* couleur du texte normal */
  --text-h: #08060d;     /* couleur des titres */
  --bg: #fff;            /* couleur de fond */
  --accent: #aa3bff;     /* couleur principale (violet) */
  --border: #e5e4e7;     /* couleur des bordures */
}
```

La notation `--nom-variable` est une variable CSS. Pour l'utiliser ailleurs :

```css
h1 {
  color: var(--text-h);       /* utilise la variable --text-h */
  border: 1px solid var(--border);
}
```

**Le mode sombre automatique**

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #16171d;       /* fond sombre */
    --text-h: #f3f4f6;   /* titres clairs */
  }
}
```

Si l'ordinateur de l'utilisateur est en mode sombre, le navigateur remplace
automatiquement les variables par leurs versions sombres. Pas besoin de JavaScript,
pas besoin d'un bouton "thème sombre" — le navigateur gère ça tout seul.

---

## 7. Les deux concepts fondamentaux de React

Pour l'instant on a vu des composants statiques — ils affichent toujours la même chose.
Voici les deux concepts qui rendent React puissant pour créer des interfaces vivantes.

### Les Props — passer des données à un composant

Une **prop** (abréviation de "propriété") est une donnée qu'on passe à un composant,
comme on passe un argument à une fonction.

```jsx
// On appelle Banner avec une prop "titre"
function App() {
  return <Banner titre="Bienvenue à la maison" />
}

// Banner reçoit la prop et l'utilise
function Banner({ titre }) {
  return <h1>{titre}</h1>
}
```

Analogie : les props sont comme les **paramètres d'une commande au restaurant**.
Tu commandes "un café, sans sucre, avec du lait" — ce sont tes props. Le composant
`Café` reçoit ces informations et prépare le café en conséquence.

Une règle à retenir : **les props sont en lecture seule**. Un composant peut lire
ses props, mais ne peut pas les modifier. Il les affiche, c'est tout.

---

### Le State — la mémoire d'un composant

Le **state** est ce qui rend un composant dynamique — capable de changer avec le temps.

```jsx
import { useState } from 'react'

function Compteur() {
  // "count" est la valeur actuelle
  // "setCount" est la fonction pour changer cette valeur
  const [count, setCount] = useState(0)  // 0 = valeur de départ

  return (
    <div>
      <p>Tu as cliqué {count} fois</p>
      <button onClick={() => setCount(count + 1)}>
        Cliquer
      </button>
    </div>
  )
}
```

Chaque fois qu'on clique, `setCount` change la valeur de `count`.
React détecte ce changement et **réaffiche automatiquement** le composant avec
la nouvelle valeur.

Analogie : le state est comme le **score d'un match de football** affiché
au tableau. Quand quelqu'un marque un but (`setCount`), le tableau se met à jour
(`React réaffiche`). Personne ne recharge la page — seul le score change.

**Pourquoi ne pas juste modifier une variable normale ?**

```jsx
// ❌ Ne fonctionne PAS — React n'est pas prévenu du changement
let count = 0;
<button onClick={() => { count = count + 1 }}>Cliquer</button>

// ✅ Fonctionne — setCount prévient React qu'il doit réafficher
const [count, setCount] = useState(0);
<button onClick={() => setCount(count + 1)}>Cliquer</button>
```

La différence : `setCount` ne fait pas que changer la valeur — elle **notifie React**
qu'il doit recalculer et réafficher le composant. Sans cette notification, l'affichage
ne change jamais, même si la variable a changé en mémoire.

---

## 8. Lancer le projet

### Première fois (installation)

```bash
npm install
```

Cette commande lit `package.json` et télécharge tous les outils nécessaires
dans le dossier `node_modules/`. À faire **une seule fois** après avoir cloné le projet.

### Tous les jours (développement)

```bash
npm run dev
```

Vite démarre un serveur local. Ouvre l'adresse affichée (généralement `http://localhost:5173`)
dans ton navigateur. Chaque sauvegarde de fichier met à jour la page automatiquement.

### Arrêter le serveur

Appuie sur `Ctrl + C` dans le terminal.

---

## En résumé

| Ce qu'on a vu | Ce que ça fait |
|---------------|----------------|
| **Composant** | Une fonction qui retourne du JSX (du HTML dans du JavaScript) |
| **JSX** | La syntaxe HTML qu'on écrit dans les fichiers `.jsx` |
| **Variable dans JSX** | `{maVariable}` — affiche la valeur d'une variable ou d'un calcul |
| **Import d'image** | `import img from './assets/photo.jpg'` puis `<img src={img} />` |
| **CSS Modules** | Styles isolés par composant, importés comme `import styles from './Foo.module.css'` |
| **Tableau d'objets** | Stocker les données séparément du rendu |
| **`.map()`** | Transformer un tableau en liste d'éléments JSX |
| **`key`** | Identifiant unique obligatoire sur chaque élément d'une liste `.map()` |
| **Props** | Des données passées d'un composant parent à un composant enfant |
| **State** | La "mémoire" d'un composant — quand ça change, l'affichage se met à jour |
| **Vite** | L'outil qui fait tourner le projet et traduit React pour le navigateur |
| **npm** | Le gestionnaire qui télécharge les bibliothèques |

La progression naturelle à partir d'ici :
1. Ajouter des **props** à `ShoppingList` pour filtrer les plantes (ex : afficher seulement les best-sellers)
2. Créer un composant `PlantCard` réutilisable pour chaque plante
3. Introduire le **state** pour rendre le panier interactif (ajouter/supprimer des articles)

---

*Ce guide évolue avec le projet — chaque nouvelle notion sera ajoutée au fil des séances.*
