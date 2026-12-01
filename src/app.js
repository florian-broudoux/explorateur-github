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
const choixTri = document.querySelector("#choix-tri");

let depotsCourants = [];

// Fonction pour trier par etoiles, date, ou nom
function trierDepots(depots, critere) {
    const copie = [...depots];
    if (critere === "etoiles") {
        copie.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else if (critere === "date") {
        copie.sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    } else {
        copie.sort((a, b) => a.name.localeCompare(b.name));
    }
    return copie;
}

// Fonction pour afficher les dépots après le tri
function afficherDepotsTries() {
    afficherDepots(trierDepots(depotsCourants, choixTri.value));
}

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
        depotsCourants = depots;
        afficherProfil(profil);
        afficherMessage(`Profil de ${profil.login}`);
        afficherDepotsTries();
    } catch (erreur) {
        afficherErreur(erreur.message);
    }
});

// Evenement sur le changement de tri
choixTri.addEventListener("change", afficherDepotsTries);

// Démarrage
afficherMessage(
    "Veuillez saisir un nom d'utilisateur Github, puis lancez la recherche",
);
