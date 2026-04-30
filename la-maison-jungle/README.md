# La Maison Jungle

Application web de vente de plantes, construite avec **React** et **Vite**.

## Structure du projet

```
src/
├── App.jsx                        # Composant racine — assemble Banner, Cart et ShoppingList
├── components/
│   ├── Banner.jsx                 # Bannière avec image et titre de bienvenue
│   ├── Cart.jsx                   # Panier avec liste d'articles et total calculé
│   ├── ShoppingList.jsx           # Liste des plantes disponibles (générée depuis un tableau)
│   └── style/
│       ├── Banner.module.css      # Styles CSS modules pour la bannière
│       ├── Cart.css               # Styles pour le panier
│       └── ShoppingList.css       # Styles pour la liste de plantes
└── assets/
    ├── hero.png
    └── unsplash.jpg               # Image utilisée dans la bannière
```

## Composants

### `Banner`
Affiche une image de fond et le titre **"Bienvenue à la maison"**. Utilise les **CSS Modules** pour l'isolation des styles.

### `Cart`
Affiche un panier statique avec trois articles (Montsera, Lierre, Bouquet de fleurs) et calcule le total dynamiquement avec des variables JavaScript.

### `ShoppingList`
Parcourt un tableau `plantList` avec la méthode `.map()` pour afficher la liste des plantes disponibles. Chaque plante possède les propriétés suivantes :

| Propriété    | Type      | Description                        |
|--------------|-----------|------------------------------------|
| `id`         | string    | Identifiant unique                 |
| `name`       | string    | Nom de la plante                   |
| `category`   | string    | Catégorie (ex : `"classique"`)     |
| `isBestSale` | boolean   | Indique si c'est un best-seller    |

## Concepts React abordés

- Création et export de **composants fonctionnels** (`function` et arrow function)
- **JSX** : écriture de HTML dans JavaScript
- **Interpolation** de variables `{variable}` dans le JSX
- **Import/Export** de composants entre fichiers
- Rendu de liste avec `.map()` et prop `key`
- **CSS Modules** vs CSS global

## Lancer le projet

```bash
npm install
npm run dev
```
