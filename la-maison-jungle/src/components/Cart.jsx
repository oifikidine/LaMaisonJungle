/* ============================================================
 * COMPOSANT : Cart
 * RÔLE      : Afficher le panier avec les articles et le total
 * REÇOIT    : Rien (pas de props) — les prix sont écrits en dur pour l'instant
 * AFFICHE   : Une liste d'articles avec leur prix et le total calculé
 * UTILISÉ   : Dans App.jsx
 *
 * ÉTAPES :
 *   1. On importe le fichier CSS pour styliser le panier
 *   2. On déclare les prix de chaque article dans des variables
 *   3. On affiche la liste des articles avec leur prix
 *   4. On calcule et affiche le total automatiquement
 * ============================================================ */

// ÉTAPE 1 — On importe le fichier CSS propre au composant Cart
import './style/Cart.css'

const Cart = () => {

    // ÉTAPE 2 — On déclare les prix dans des variables
    // Avantage : si on veut changer un prix, on le change ici une seule fois
    const montsera = 8
    const lierre = 12
    const bouquet = 9

    return (
        <div className="cart">
            <h2 className="cart-title">Voici votre panier</h2>

            {/* ÉTAPE 3 — On affiche chaque article avec son prix
                Les {} permettent d'afficher la valeur d'une variable dans le JSX */}
            <ul className="cart-list">
                <li className="cart-item">Montsera: {montsera} €</li>
                <li className="cart-item">Lierre: {lierre} €</li>
                <li className="cart-item">Bouquet de fleurs: {bouquet} €</li>
            </ul>

            {/* ÉTAPE 4 — On calcule le total directement dans le JSX
                {montsera + lierre + bouquet} : React fait le calcul et affiche le résultat */}
            <p className="cart-total">Total: {montsera + lierre + bouquet} €</p>
        </div>
    )
}

export default Cart
