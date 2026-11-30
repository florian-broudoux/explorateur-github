// Selection d'élements HTML
const ZoneProfil = document.querySelector("#zone-profil");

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
titre.id = "profil-titre"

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
    elementValeur.textContent= valeur ?? 0;

    const elementLibelle = document.createElement("span");
    elementLibelle.textContent = libelle;

    // Valeur et Libelle vont dans "li", puis li va dans "ul"
    element.append(elementValeur, elementLibelle);
    statistiques.append(element);
});

const lien = document.createElement("a");
lien.textContent= "Voir le profil sur GitHub";
lien.href= urlProfil;
lien.target= "_blank";
lien.rel = "noopener noreferrer"

// Envoi de chaque élément dans la section zone profil
ZoneProfil.replaceChildren(
    avatar,
    titre,
    login,
    texteBio,
    texteLieu,
    statistiques,
    lien,
);

// On ne masque plus la zone
ZoneProfil.hidden = false;
}
