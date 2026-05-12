import { useState } from 'react'

const QuestionForm = () => {

  // On crée une variable d'état "inputValue" qui contient le texte du textarea.
  // useState('Tapez votre question') → c'est la valeur affichée au démarrage.
  // setInputValue → la fonction qu'on appelle pour changer cette valeur.
  // Quand setInputValue est appelée, React réaffiche le composant avec la nouvelle valeur.
  const [inputValue, setInputValue] = useState('Tapez votre question')

  // Cette fonction est appelée à chaque fois que l'utilisateur tape un caractère.
  // Elle reçoit "value" = le texte complet actuellement écrit dans le textarea.
  const checkValue = (value) => {

    // On vérifie que le champ n'est pas vide avant de mettre à jour le state.
    // Si l'utilisateur efface tout, on ne met pas à jour → le textarea garde sa valeur.
    if (value.length > 0) {

      // On met à jour le state avec le nouveau texte.
      // → React réaffiche le composant, le textarea affiche la nouvelle valeur.
      setInputValue(value)
    }
  }

  return (
    <div>
      {/*
        "value={inputValue}" → le textarea affiche toujours ce qui est dans le state.
        C'est ce qu'on appelle un input "contrôlé" : c'est React qui contrôle
        ce qui est affiché, pas le navigateur.

        "onChange" → déclenché à chaque frappe clavier.
        "e" est l'événement, "e.target.value" est le texte écrit dans le textarea.
        On envoie ce texte à checkValue pour qu'elle décide si on met à jour ou non.
      */}
      <textarea
        value={inputValue}
        onChange={(e) => checkValue(e.target.value)}
      />

      {/*
        Au clic sur le bouton, on affiche le contenu actuel du state dans une alert.
        "inputValue" contient toujours le dernier texte validé par checkValue.
      */}
      <button onClick={() => alert(inputValue)}>Envoyez</button>
    </div>
  )
}

export default QuestionForm
