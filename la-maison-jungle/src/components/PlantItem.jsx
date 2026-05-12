/* ============================================================
 * COMPOSANT : PlantItem
 * RÔLE      : Afficher le détail d'UNE seule plante (image, nom, niveaux)
 * REÇOIT    : id, cover, name, water, light, isBestSale (via props)
 * AFFICHE   : Une carte plante avec son image, son nom et ses échelles
 * UTILISÉ   : Dans ShoppingList.jsx (une fois par plante via .map())
 *
 * ÉTAPES :
 *   1. On reçoit toutes les infos de la plante via les props
 *   2. On affiche l'image de la plante
 *   3. On affiche le nom de la plante
 *   4. On affiche l'échelle d'arrosage (💧) via CareScale
 *   5. On affiche l'échelle de lumière (☀️) via CareScale
 * ============================================================ */

// On importe CareScale pour afficher les niveaux d'arrosage et de lumière
import CareScale from './CareScale'

// On importe le module CSS propre à PlantItem
import styles from './style/PlantItem.module.css'

const PlantItem = ({ id, cover, name, water, light, isBestSale }) => {

    // handleClick est la fonction d'événement déclenchée au clic sur la carte.
    // "event" est l'objet événement passé automatiquement par le navigateur —
    // il contient des infos sur le clic (position de la souris, élément cliqué, etc.)
    const handleClick = (event) => {
        // preventDefault() empêche le comportement par défaut du navigateur.
        // Ex : sur un <a>, il empêche la navigation ; sur un <form>, il empêche l'envoi.
        // Ici sur un <li> il n'y a pas de comportement par défaut, mais c'est une bonne pratique.
        event.preventDefault()
        console.log('Plante cliquée :', name)
        console.log('Détail de l\'événement :', event)
    }

    return (
        // ÉTAPE 1 — On reçoit les props et on crée un <li> pour cette plante
        // key={id} est obligatoire pour que React identifie chaque élément de liste
        // onClick={handleClick} : on passe la RÉFÉRENCE de la fonction (sans les parenthèses)
        // Si on écrivait onClick={handleClick()} elle se déclencherait au rendu, pas au clic
        <li key={id} className={styles.ImjPlantItem} onClick={handleClick}>

            {/* ÉTAPE 2 — On affiche l'image de la plante
                src={cover}     : le chemin de l'image vient de la prop "cover"
                alt={`${name}`} : texte de remplacement si l'image ne charge pas */}
            <img className={styles.ImjPlantItemCover} src={cover} alt={`${name}`} />

            {/* ÉTAPE 3 — On affiche le nom de la plante
                {name} affiche la valeur de la prop "name" */}
            {name}

            <div>
                {/* ÉTAPE 4 — On passe le niveau d'arrosage à CareScale
                    careType="water" → CareScale sait qu'il doit afficher 💧
                    scaleValue={water} → on lui envoie le nombre (1, 2 ou 3) */}
                <CareScale careType="water" scaleValue={water} />

                {/* ÉTAPE 5 — On passe le niveau de lumière à CareScale
                    careType="light" → CareScale sait qu'il doit afficher ☀️
                    scaleValue={light} → on lui envoie le nombre (1, 2 ou 3) */}
                <CareScale careType="light" scaleValue={light} />
            </div>
        </li>
    )
}

export default PlantItem
