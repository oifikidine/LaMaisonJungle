/* ============================================================
 * COMPOSANT : CareScale
 * RÔLE      : Afficher une échelle visuelle de 1 à 3 emojis
 *             pour indiquer le niveau d'arrosage ou de lumière
 * REÇOIT    : scaleValue (nombre 1-3) + careType ("water" ou "light")
 * AFFICHE   : 💧💧💧 pour l'eau  /  ☀️☀️ pour la lumière (selon le niveau)
 * UTILISÉ   : Dans ShoppingList.jsx et PlantItem.jsx
 *
 * ÉTAPES :
 *   1. On reçoit les props scaleValue et careType depuis le parent
 *   2. On prépare le tableau [1, 2, 3] pour avoir 3 cases à afficher
 *   3. On choisit l'emoji selon careType (☀️ ou 💧)
 *   4. On parcourt [1, 2, 3] avec .map() et on allume les cases jusqu'au niveau
 *   5. On retourne les emojis dans une <div>
 * ============================================================ */

const quantityLabel = {
    1: 'peu',
    2: 'moderement',
    3: 'beaucoup'
}

const CareScale = ({ scaleValue, careType }) => {

    // ÉTAPE 1 — On reçoit depuis le parent :
    //   scaleValue : le niveau de la plante (ex: 2)
    //   careType   : le type de soin ("water" ou "light")

    // ÉTAPE 2 — On crée un tableau fixe [1, 2, 3]
    // Ce tableau servira de "gabarit" pour afficher toujours 3 cases
    const range = [1, 2, 3];

    // ÉTAPE 3 — On choisit l'emoji selon le type de soin reçu
    // Si careType vaut "light" → ☀️, sinon → 💧
    const scaleType = careType === 'light' ? '☀️' : '💧';

    return (
        <div
        onClick={() => {
            alert(`Cette plante a besoin de ${quantityLabel[scaleValue]} ${
                careType === 'light' ? 'de lumière' : "d'arrosage"
            }`)
        }}
        >
            {
                // ÉTAPE 4 — On parcourt [1, 2, 3] avec .map()
                // À chaque tour, rangeElement vaut 1, puis 2, puis 3
                // Si scaleValue >= rangeElement → on affiche l'emoji (case allumée)
                // Sinon → null (case vide, rien affiché)
                // Exemple : scaleValue=2 → ☀️ ☀️ (rien)
                range.map((rangeElement) =>
                    scaleValue >= rangeElement
                        ? (<span key={rangeElement.toString()}>{scaleType}</span>)
                        : null
                )
            }
        </div>

        // ÉTAPE 5 — React retourne la <div> avec les emojis générés
    )
}

export default CareScale;
