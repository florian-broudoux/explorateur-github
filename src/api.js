// Mode démo pour ne pas atteindre la limite des requêtes
const MODE_DEMO = true;

// fonction commune pour lire du JSON
async function lireJSON(adresse) {
    const reponse = await fetch(adresse);
    if (!reponse.ok) {
        throw new Error(`Erreur ${reponse.status}`);
    }
    return reponse.json();
}

// fonction qui charge les données dans le fichier donnees ou dans l'API
export function chargerProfil(pseudo) {
    if (MODE_DEMO) {
        if (pseudo === "octocat") {
            return lireJSON(`./donnees/octocat.json`);
        } else {
            throw new Error("Utilisateur introuvable");
        }
    }
    return lireJSON(
        `https://api.github.com/users/${encodeURIComponent(pseudo)}`,
    );
}

export function chargerDepots(pseudo) {
    if (MODE_DEMO) {
        if (pseudo === "octocat") {
            console.log("test ok");
            return lireJSON(`./donnees/octocat-repos.json`);
        } else {
            console.log("test erreur");
            throw new Error("Utilisateur introuvable");
        }
    }
    return lireJSON(
        `https://api.github.com/users/${encodeURIComponent(pseudo)}/repos?per_page=100)`,
    );
}
