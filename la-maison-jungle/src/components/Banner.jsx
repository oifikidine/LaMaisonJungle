/* ============================================================
 * COMPOSANT : Banner
 * RÔLE      : Afficher la bannière en haut de la page
 * REÇOIT    : children (= ce qu'on met entre <Banner> et </Banner> dans App.jsx)
 * AFFICHE   : Une div stylisée qui contient l'image et le titre passés depuis App.jsx
 * UTILISÉ   : Dans App.jsx
 *
 * ÉTAPES :
 *   1. On importe les styles CSS et l'image
 *   2. On reçoit la prop spéciale "children" depuis App.jsx
 *   3. On retourne une <div> stylisée qui affiche les children à l'intérieur
 * ============================================================ */

// ÉTAPE 1a — On importe les styles CSS pour styliser la bannière
import styles from './style/Banner.module.css'

// ÉTAPE 1b — On importe l'image (disponible si besoin, mais ici l'image vient des children)
import unsplashImage from '../assets/unsplash.jpg'

// ÉTAPE 2 — On reçoit "children" comme prop
// "children" est un mot réservé React : il représente tout ce qu'on
// place ENTRE <Banner> et </Banner> dans le parent (App.jsx)
// Exemple : <Banner><img/><h1>Titre</h1></Banner> → children = l'image + le titre
const Banner = ({ children }) => {

    return (
        // ÉTAPE 3 — On retourne une <div> avec le style de la bannière
        // {children} est remplacé par l'image et le titre envoyés depuis App.jsx
        <div className={styles.banner}>
            {children}
        </div>
    )
}

export default Banner
