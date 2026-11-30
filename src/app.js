// Fonction importé
import { chargerProfil } from "./api";
import { afficherProfil } from "./dom";

// Selection d'élements html
const formRecherche = document.querySelector(`#form-recherche`);
const champPseudo = document.querySelector(`#champ-pseudo`);

// Evenement à l'envoi du formulaire => Charge le profil ou message d'erreur
formRecherche.addEventListener("submit", async(event) => {
  event.preventDefault();
  try {
    const profil = await chargerProfil(champPseudo.value.trim());
    afficherProfil(profil);
  } catch (erreur) {
    console.error(erreur.message);
  }
})
