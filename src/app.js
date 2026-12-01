// Fonction importé
import { chargerProfil, chargerDepots } from "./api";
import {
    afficherChargement,
    afficherDepots,
    afficherErreur,
    afficherHistorique,
    afficherMessage,
    afficherProfil,
    viderResultats,
} from "./dom";
import { ajouterAHistorique, chargerHistorique, sauvegarderHistorique } from "./historique";

// Selection d'élements html
const formRecherche = document.querySelector(`#form-recherche`);
const champPseudo = document.querySelector(`#champ-pseudo`);
const choixTri = document.querySelector("#choix-tri");
const zoneHistorique = document.querySelector("#zone-historique");

let depotsCourants = [];
let historique = chargerHistorique();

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

async function rechercher(texte) {
    const pseudo = texte.trim();
    viderResultats();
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
        historique = ajouterAHistorique(historique, profil.login);
        sauvegarderHistorique(historique);
        afficherHistorique();
    } catch (erreur) {
        depotsCourants = [];
        viderResultats();
        afficherErreur(erreur.message);
    }
}

// Evenement à l'envoi du formulaire => Charge le profil ou message d'erreur
formRecherche.addEventListener("submit", (event) => {
    event.preventDefault();
    rechercher(champPseudo.value);    
});

// Evenement sur le changement de tri
choixTri.addEventListener("change", afficherDepotsTries);

// Evenement sur le clic dans les boutons de l'historique
zoneHistorique.addEventListener("click", (event) => {
    const bouton = event.target.closest("button[data-pseudo]");
    if (bouton) {
        champPseudo.value = bouton.dataset.pseudo;
        rechercher(bouton.dataset.pseudo);
    }
});

// Démarrage
afficherMessage(
    "Veuillez saisir un nom d'utilisateur Github, puis lancez la recherche",
);
afficherHistorique();
