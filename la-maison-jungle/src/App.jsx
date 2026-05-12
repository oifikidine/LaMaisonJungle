/* ============================================================
 * COMPOSANT : App
 * RÔLE      : Composant principal — point d'entrée de toute l'application
 * REÇOIT    : Rien (pas de props, c'est le composant racine)
 * AFFICHE   : La bannière (Banner), le panier (Cart) et la liste des plantes (ShoppingList)
 * UTILISÉ   : Dans main.jsx (le fichier qui démarre React)
 *
 * ÉTAPES :
 *   1. On importe tous les composants et ressources nécessaires
 *   2. On déclare la variable title pour le titre de la bannière
 *   3. On affiche Banner en lui passant l'image et le titre comme children
 *   4. On affiche Cart (le panier)
 *   5. On affiche ShoppingList (la liste des plantes)
 * ============================================================ */

// ÉTAPE 1a — Imports React et outils (useState prévu pour plus tard)
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// ÉTAPE 1b — On importe nos composants
// Chaque import rend le composant utilisable comme une balise JSX (<Banner />, etc.)
import Banner from './components/Banner'
import Cart from './components/Cart'
import ShoppingList from './components/ShoppingList'
import QuestionForm from './components/QuestionForm'
import Footer from './components/Footer'

// ÉTAPE 1c — On importe l'image et les styles de la bannière
import logo from '../src/assets/unsplash.jpg'
import styles from '../src/components/style/Banner.module.css'

function App() {

    // ÉTAPE 2 — On déclare le titre de la bannière dans une variable
    // On pourra ainsi le modifier facilement sans toucher au JSX
    const title = "Bienvenue à la maison"

    return (
        // Le fragment <> </> regroupe plusieurs composants sans créer de balise HTML en plus
        <>
            {/* ÉTAPE 3 — On affiche Banner avec l'image et le titre comme children
                Tout ce qui est entre <Banner> et </Banner> devient la prop "children"
                que Banner.jsx affiche via {children} */}
            <Banner>
                <img src={logo} alt="logo" className={styles.logo} />
                <h1 className={styles.title}>{title}</h1>
            </Banner>

            {/* ÉTAPE 4 — On affiche le composant Cart (panier d'achat) */}
            <Cart />

            {/* ÉTAPE 5 — On affiche le composant ShoppingList (liste de toutes les plantes) */}
            <ShoppingList />

            {/* ÉTAPE 6 — On affiche le formulaire de question */}
            <QuestionForm />

            {/* ÉTAPE 7 — On affiche le pied de page */}
            <Footer />
        </>
    )
}

export default App
