
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// j'importe le composant Banner depuis le dossier components.
import Banner from './components/Banner'

// J'importe le composant Cart depuis le dossier components.
import Cart from './components/Cart'
import ShoppingList from './components/ShoppingList'

// Je déclare la fonction composant "App" avec le mot-clé "function".
// En React, un composant est une fonction qui retourne du JSX.
// "App" est le composant principal qui contient toute l'interface de l'application.
function App() {

  // Le mot-clé "return" indique ce que le composant va afficher à l'écran. Le composant App va afficher le composant Banner
  // 
  return (

    <>
      {/* On utilise le composant Banner ici, comme si c'était une balise HTML. */
      /* Cela va afficher tout ce que le composant Banner retourne. */}
      <Banner />

        {/* Ici j'utilise le composant Cart. */}
      <Cart />

      {/* Ici j'utilise le composant ShoppingList */}
      <ShoppingList />
    </>
  )
}

// On exporte le composant App avec "export default".
// Cela permet aux autres fichiers  de l'importer et de l'utiliser.

export default App
