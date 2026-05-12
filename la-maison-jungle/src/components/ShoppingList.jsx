/* ============================================================
 * COMPOSANT : ShoppingList
 * RÔLE      : Afficher la liste complète de toutes les plantes disponibles
 * REÇOIT    : Rien (pas de props) — il utilise directement le tableau plantList
 * AFFICHE   : Une liste <ul> avec une carte par plante (best-seller, nom, soldes, niveaux)
 * UTILISÉ   : Dans App.jsx
 * ============================================================ */

/*
 * ShoppingList est un composant React qui affiche la liste des plantes disponibles.
 * Il est utilisé dans l'application pour montrer les produits à acheter.
 */

// On importe les styles CSS depuis le fichier module CSS associé.
// Les styles sont importés comme un objet JS : styles.maClasse
import styles from './style/ShoppingList.module.css'

import CareScale from './CareScale'

import PlantItem from './PlantItem'

import montsera from '../assets/montsera.avif'

/*
 * plantList est un tableau d'objets. Chaque objet représente une plante avec :
 * - name        : le nom de la plante
 * - category    : sa catégorie
 * - id          : un identifiant unique (utilisé par React pour la clé key={})
 * - isBestSale  : true si c'est un best-seller, false sinon
 * - isSpecialOffer : true si la plante est en offre spéciale, false sinon
 *
 * Ce tableau est déclaré EN DEHORS du composant car il ne change pas.
 * Si on le mettait à l'intérieur, il serait recréé à chaque rendu — inutile ici.
 */
const plantList = [
    {
        name: 'montsera',
        cover: montsera,
        category: 'classique',
        id: '1',
        isBestSale: true,
        isSpecialOffer: false,
        water: 3,
        light: 1
    },
    {
        name: 'ficus lyrata',
        cover: montsera,
        category: 'classique',
        id: '2',
        isBestSale: false,
        isSpecialOffer: true,
        water: 1,
        light: 3
    },
    {
        name: 'pothos argenté',
        cover: montsera,
        category: 'classique',
        id: '3',
        isBestSale: true,
        isSpecialOffer: false,
        water: 2,
        light: 2
    },
    {
        name: 'yucca',
        cover: montsera,
        category: 'classique',
        id: '4',
        isBestSale: false,
        isSpecialOffer: true,
        water: 1,
        light: 3
    },
    {
        name: 'palmier',
        cover: montsera,
        category: 'classique',
        id: '5',
        isBestSale: false,
        isSpecialOffer: false,
        water: 2,
        light: 3
    },
    {
        name: 'mawa fulera',
        cover: montsera,
        category: 'classique',
        id: '6',
        isBestSale: true,
        isSpecialOffer: true,
        water: 1,
        light: 1
    },
    {
        name: 'mubuwasera',
        cover: montsera,
        category: 'classique',
        id: '7',
        isBestSale: false,
        isSpecialOffer: false,
        water: 3,
        light: 2
    },
    {
        name: 'lang lang',
        cover: montsera,
        category: 'classique',
        id: '8',
        isBestSale: true,
        isSpecialOffer: false,
        water: 2,
        light: 3
    },
];


/*
 * ShoppingList est un composant fonctionnel (arrow function).
 *
 */
const ShoppingList = () => {
    return (

        // <ul> est la balise HTML pour une liste non ordonnée .
        // className remplace l'attribut "class" du HTML classique (mot réservé en JS).
        // styles['lmj-plant-list'] récupère la classe CSS "lmj-plant-list" du module CSS.
        // On utilise la notation [] et non le point car le nom contient des tirets.
        <ul className={styles['lmj-plant-list']}>
            {
                /*
                 * .map() parcourt chaque élément du tableau plantList.
                 * Pour chaque plante, on retourne un élément <li>.
                 * C'est l'équivalent d'une boucle for.
                 */
                // key={id} permet à React d'identifier chaque PlantItem de façon unique
                plantList.map(({id, name, cover, water, light}) => (
                    <PlantItem
                        key={id}
                        id={id}
                        name={name}
                        cover={cover}
                        water={water}
                        light={light}
                    />
                ))
            }
        </ul>
    )
}


// On exporte le composant pour pouvoir l'importer dans d'autres fichiers (ex: App.jsx)
export default ShoppingList
