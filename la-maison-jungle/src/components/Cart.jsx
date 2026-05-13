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
import { useState } from 'react'
import './style/Cart.css'

const Cart = () => {

    // ÉTAPE 2 — On déclare les prix dans des variables
    // Avantage : si on veut changer un prix, on le change ici une seule fois
    const montseraPrice = 8
    const lierre = 12
    const bouquet = 9
    const [cart, updateCart] = useState(0)
    const [open, setOpen] = useState(false)



    return open ? (
        <div className="cart">
            <button className="btn-ghost" onClick={() => setOpen(false)}>Fermer</button>
            <h2 className="cart-title">Voici votre panier</h2>
            <div>
                Montsera: {montseraPrice} €
                <button className="btn-add" onClick={() => updateCart(cart + 1)}>Ajouter</button>
                <button className="btn-clear" onClick={() => updateCart(0)}>Vider le panier</button>
            </div>

        

            {/* ÉTAPE 3 — On affiche chaque article avec son prix
                Les {} permettent d'afficher la valeur d'une variable dans le JSX */}
            <ul className="cart-list">
                <li className="cart-item">Montsera: {montseraPrice} €</li>
                <li className="cart-item">Lierre: {lierre} €</li>
                <li className="cart-item">Bouquet de fleurs: {bouquet} €</li>
            </ul>

            {/* ÉTAPE 4 — On calcule le total directement dans le JSX
                {montsera + lierre + bouquet} : React fait le calcul et affiche le résultat */}
            <p className="cart-total">Total: {montseraPrice * cart} €</p>
        </div>
    ) : (
        <button onClick={()=> setOpen(true)}>Ouvrir le panier</button>
    )
}

export default Cart
