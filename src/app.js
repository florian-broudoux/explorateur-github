// Fonction importé
import { chargerProfil, chargerDepots } from "./api";
import {
    afficherChargement,
    afficherDepots,
    afficherErreur,
    afficherMessage,
    afficherProfil,
} from "./dom";

// Selection d'élements html
const formRecherche = document.querySelector(`#form-recherche`);
const champPseudo = document.querySelector(`#champ-pseudo`);

// Evenement à l'envoi du formulaire => Charge le profil ou message d'erreur
formRecherche.addEventListener("submit", async (event) => {
    event.preventDefault();
    const pseudo = champPseudo.value.trim();
    afficherChargement("Chargement du profil");
    try {
        const [profil, depots] = await Promise.all([
            chargerProfil(pseudo),
            chargerDepots(pseudo),
        ]);
        afficherProfil(profil);
        afficherMessage(`Profil de ${profil.login}`);
        afficherDepots(depots);
    } catch (erreur) {
        afficherErreur(erreur.message);
    }
});

// Démarrage
afficherMessage(
    "Veuillez saisir un nom d'utilisateur Github, puis lancez la recherche",
);
