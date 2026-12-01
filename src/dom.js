import { chargerHistorique } from "./historique";

// Selection d'élements HTML
const zoneProfil = document.querySelector("#zone-profil");
const zoneEtat = document.querySelector("#zone-etat");
const listeDepots = document.querySelector("#liste-depots");
const zoneDepots = document.querySelector("#zone-depots");
const zoneHistorique = document.querySelector("#zone-historique");

// Afficher la date dans le bon format
function formaterDate(dateISO) {
    return new Date(dateISO).toLocaleDateString("fr-FR");
}

//3 fonction pour afficher message, chargement, erreur

export function afficherMessage(texte) {
    zoneEtat.classList.remove("chargement", "erreur");
    zoneEtat.textContent = texte;
}

export function afficherChargement(texte) {
    zoneEtat.classList.remove("erreur");
    zoneEtat.classList.add("chargement");
    zoneEtat.textContent = texte;
}

export function afficherErreur(texte) {
    zoneEtat.classList.add("erreur");
    zoneEtat.classList.remove("chargement");
    zoneEtat.textContent = texte;
}

// Masquer le précédent résultat à chaque nouvelle recherche
export function viderResultats() {
    zoneProfil.hidden = true;
    zoneProfil.replaceChildren();
    zoneDepots.hidden = true;
    listeDepots.replaceChildren();
}

// Fonction pour afficher le profil recherché
export function afficherProfil(profil) {
    // renommer les propriétés sur GitHub
    const {
        login: pseudo,
        name: nom,
        avatar_url: urlAvatar,
        bio,
        location: lieu,
        public_repos: nbDepots,
        followers,
        following,
        html_url: urlProfil,
    } = profil;

    // Création de chaque élément du profil
    const avatar = document.createElement("img");
    avatar.src = urlAvatar;
    avatar.alt = `Avatar de ${pseudo}`;

    const titre = document.createElement("h2");
    titre.textContent = nom ?? pseudo;
    titre.id = "profil-titre";

    const login = document.createElement("p");
    login.textContent = `@${pseudo}`;
    login.className = "profil-login";

    const texteBio = document.createElement("p");
    texteBio.textContent = bio?.trim() || "Pas de bio renseignée.";
    texteBio.className = "profil-bio";

    const texteLieu = document.createElement("p");
    texteLieu.textContent = lieu?.trim() || "Localisation non renseignée";
    texteLieu.className = "profil-lieu";

    const statistiques = document.createElement("ul");
    statistiques.className = "statistiques";

    const chiffres = [
        ["dépôts", nbDepots],
        ["abonnés", followers],
        ["abonnements", following],
    ];

    // Boucle pour créer les 3 statistiques du profil
    chiffres.forEach(([libelle, valeur]) => {
        const element = document.createElement("li");

        const elementValeur = document.createElement("strong");
        elementValeur.textContent = valeur ?? 0;

        const elementLibelle = document.createElement("span");
        elementLibelle.textContent = libelle;

        // Valeur et Libelle vont dans "li", puis li va dans "ul"
        element.append(elementValeur, elementLibelle);
        statistiques.append(element);
    });

    const lien = document.createElement("a");
    lien.textContent = "Voir le profil sur GitHub";
    lien.href = urlProfil;
    lien.target = "_blank";
    lien.rel = "noopener noreferrer";

    // Envoi de chaque élément dans la section zone profil
    zoneProfil.replaceChildren(
        avatar,
        titre,
        login,
        texteBio,
        texteLieu,
        statistiques,
        lien,
    );

    // On ne masque plus la zone
    zoneProfil.hidden = false;
}

// Fonction pour créer une carte d'un dépot
function creerDepot({
    name: nom,
    html_url: url,
    description,
    language,
    stargazers_count: etoiles,
    updated_at: miseAJour,
}) {
    // Création de chaque element
    const element = document.createElement("li");

    const titre = document.createElement("h3");
    const lien = document.createElement("a");
    lien.textContent = nom;
    lien.href = url;
    lien.target = "_blank";

    const texteDescription = document.createElement("p");
    texteDescription.textContent = description ?? "Pas de description.";
    texteDescription.className = "depot-description";

    const infos = document.createElement("ul");
    infos.className = "depot-infos";

    const langue = document.createElement("li");
    langue.textContent = `Langage : ${language ?? "Non précisé"}`;

    const nbEtoiles = document.createElement("li");
    nbEtoiles.textContent = `★ ${etoiles}`;

    const maj = document.createElement("li");
    maj.textContent = `Mis à jour le ${formaterDate(miseAJour)}`;

    // Assemblage des éléments
    titre.append(lien);
    infos.append(langue, nbEtoiles, maj);
    element.append(titre, texteDescription, infos);
    return element;
}

//Fonction pour afficher les dépots de l'utilisateur recherché
export function afficherDepots(depots) {
    listeDepots.replaceChildren();
    if (depots.length === 0) {
        const vide = document.createElement("li");
        vide.textContent = "Aucun dépôt public";
        vide.className = "vide";
        listeDepots.append(vide);
    }
    depots.forEach((depot) => {
        listeDepots.append(creerDepot(depot));
    });
    zoneDepots.hidden = false;
}

// Fonction pour afficher les dernieres recherches
export function afficherHistorique() {
    const historique = chargerHistorique();
    zoneHistorique.replaceChildren();

    if (historique.length === 0) {
        const vide = document.createElement("li");
        vide.className = "vide";
        vide.textContent = "L'historique est vide";
        zoneHistorique.append(vide);
        return;
    }

    historique.forEach((pseudo) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-historique";
        btn.dataset.pseudo = pseudo;
        btn.textContent = pseudo;
        btn.setAttribute("aria-label", `Voir le profil de ${pseudo}`);

        zoneHistorique.append(btn);
    });
}
