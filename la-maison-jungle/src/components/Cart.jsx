import './style/Cart.css'

/**
 * Le composant Cart représente le panier de courses.
 */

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