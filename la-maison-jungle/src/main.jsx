// On importe "StrictMode" depuis la bibliothèque React.
// StrictMode est un outil de développement qui détecte les problèmes potentiels dans l'application.
// Il n'affiche rien à l'écran, mais active des vérifications supplémentaires en mode développement.
import { StrictMode } from 'react'

// On importe "createRoot" depuis "react-dom/client".
// Cette fonction permet de créer un point d'ancrage React dans le HTML,
// c'est-à-dire l'endroit où React va "prendre le contrôle" de la page.
import { createRoot } from 'react-dom/client'

// On importe le fichier CSS global "index.css".
// Ce fichier contient les styles de base appliqués à toute l'application.
import './index.css'

// On importe le composant principal "App" depuis le fichier App.jsx.
// Ce composant est la racine de toute notre interface utilisateur.
import App from './App.jsx'

// On sélectionne l'élément HTML avec l'id "root" dans le fichier index.html.
// C'est la "div" dans laquelle React va insérer toute l'application.
// createRoot() transforme cet élément en point de montage React.
// .render() indique à React ce qu'il doit afficher à l'intérieur.
createRoot(document.getElementById('root')).render(
  // StrictMode encadre toute l'application pour activer les contrôles de développement.
  <StrictMode>
    {/* On affiche le composant App, qui contient tout le reste de l'interface. */}
    <App />
  </StrictMode>,
)
