// J'importe le fichier Banner.css appliqué au composant Banner.jsx
import styles from './style/Banner.module.css'
// J'importe l'image unsplash depuis le dossier assets
import unsplashImage from '../assets/unsplash.jpg'


// On déclare le composant "Banner" en utilisant une fonction fléchée (arrow function).
// La syntaxe "const Banner = () => { ... }" est équivalente à "function Banner() { ... }".
// C'est un composant React qui représente la bannière de la page.
const Banner = () => {
    // On déclare une variable "title" qui contient le texte du titre de la bannière
    const title = "Bienvenue à la maison"

    return (
        // On retourne la structure JSX du composant
        <div className={styles.banner}>
            {/* On affiche l'image unsplash dans la bannière */}
            <img src={unsplashImage} alt="bannière" />
            {/* On affiche le titre en utilisant la variable title entre accolades */}
            <h1 className={styles.bannerTitle}>{title}</h1>
        </div>
    )
}

// On exporte le composant Banner pour qu'il soit utilisable depuis d'autres fichiers.
// Grâce à "export default", on pourra l'importer avec : import Banner from './components/Banner'
export default Banner
