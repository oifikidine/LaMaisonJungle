import { useState } from 'react'
import styles from './style/Footer.module.css'

const Footer = () => {
  // State qui stocke l'email tapé par l'utilisateur
  // Démarre vide car l'utilisateur n'a encore rien saisi
  const [inputValue, setInputValue] = useState('')

  const handleInput = (e) => {
    setInputValue(e.target.value)
  }

  const handleBlur = () => {
    if(!inputValue.includes("@")){
      alert("Votre adresse mail est incorrecte.Il manque '@'.")
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerElem}>
        Pour les passionnés de plantes 🌿🌱🌵🌷
      </div>
      <div className={styles.footerElem}>
        Laissez-nous votre email :
      </div>
      {/*
        value={inputValue}        → l'input affiche ce qui est dans le state
        onChange={...}            → à chaque frappe, on met à jour le state
        e.target.value            → le texte actuellement écrit dans l'input
      */}
      <input
        placeholder="Entrez votre email"
        value={inputValue}
        onChange={handleInput}
        onBlur={handleBlur}
      />
    </footer>
  )
}

export default Footer
