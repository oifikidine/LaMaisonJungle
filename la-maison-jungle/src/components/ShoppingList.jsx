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
        isBestSale: true
    },
    {
        name: 'ficus lyrata',
        category: 'classique',
        id: '2',
        isBestSale: false
    },
    {
        name: 'pothos argenté',
        category: 'classique',
        id: '3',
        isBestSale: true
    },
    {
        name: 'yucca',
        category: 'classique',
        id: '4',
        isBestSale: false
    },
    {
        name: 'palmier',
        category: 'classique',
        id: '5',
        isBestSale: false
    },
    {
        name: 'mawa fulera',
        category: 'classique',
        id: '6',
        isBestSale: true
    },
    {
        name: 'mubuwasera',
        category: 'classique',
        id: '7',
        isBestSale: false
    },
    {
        name: 'lang lang',
        category: 'classique',
        id: '8',
        isBestSale: true
    },
];


// je crée mon composant ShoppingList qui renvoie une liste d'achats
const ShoppingList = () => {
    return (
        <ul className={styles['lmj-plant-list']}>
            {
                plantList.map((plant) => (
                    <li key={plant.id}>{plant.isBestSale ? <span>+++</span> : <span>---</span>}{plant.name}
                    </li>
                ))
            }
        </ul>
    )
}




// j'exporte mon composant ShoppingList
export default ShoppingList