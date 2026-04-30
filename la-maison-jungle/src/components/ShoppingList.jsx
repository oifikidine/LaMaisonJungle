/*
* ShoppingList est un composant qui contient la liste des courses
*/



import styles from './style/ShoppingList.module.css'

// je crée une liste de fleurs. par la suite, j'utiliserai la liste pour renvoyer des fleurs depuis le composant ShoppingList.
const plantList = [
    {
        name: 'montsera',
        category: 'classique',
        id: '1',
        isBestSale: true,
        isSpecialOffer: false
    },
    {
        name: 'ficus lyrata',
        category: 'classique',
        id: '2',
        isBestSale: false,
        isSpecialOffer: true
    },
    {
        name: 'pothos argenté',
        category: 'classique',
        id: '3',
        isBestSale: true,
        isSpecialOffer: false
    },
    {
        name: 'yucca',
        category: 'classique',
        id: '4',
        isBestSale: false,
        isSpecialOffer: true
    },
    {
        name: 'palmier',
        category: 'classique',
        id: '5',
        isBestSale: false,
        isSpecialOffer: false
    },
    {
        name: 'mawa fulera',
        category: 'classique',
        id: '6',
        isBestSale: true,
        isSpecialOffer: true
    },
    {
        name: 'mubuwasera',
        category: 'classique',
        id: '7',
        isBestSale: false,
        isSpecialOffer: false
    },
    {
        name: 'lang lang',
        category: 'classique',
        id: '8',
        isBestSale: true,
        isSpecialOffer: false
    },
];


// je crée mon composant ShoppingList qui renvoie une liste d'achats
const ShoppingList = () => {
    return (
        <ul className={styles['lmj-plant-list']}>
            {
                plantList.map((plant) => (
                   